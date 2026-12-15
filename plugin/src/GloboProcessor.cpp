#include "GloboProcessor.h"
#include "GloboEditor.h"
#include "RNBO_BinaryData.h"

#ifdef RNBO_INCLUDE_DESCRIPTION_FILE
 #include <rnbo_description.h>
#endif

GloboProcessor* GloboProcessor::create()
{
    nlohmann::json description, presets;

   #ifdef RNBO_BINARY_DATA_STORAGE_NAME
    extern RNBO::BinaryDataImpl::Storage RNBO_BINARY_DATA_STORAGE_NAME;
    RNBO::BinaryDataImpl::Storage storage = RNBO_BINARY_DATA_STORAGE_NAME;
   #else
    RNBO::BinaryDataImpl::Storage storage;
   #endif
    RNBO::BinaryDataImpl data (storage);

   #ifdef RNBO_INCLUDE_DESCRIPTION_FILE
    description = RNBO::patcher_description;
    presets     = RNBO::patcher_presets;
   #endif

    return new GloboProcessor (description, presets, data);
}

GloboProcessor::GloboProcessor (const nlohmann::json& patcherDescription,
                                const nlohmann::json& presets,
                                const RNBO::BinaryData& data)
    : RNBO::JuceAudioProcessor (patcherDescription, presets, data)
{
    /*  L'elenco nome -> parametro, costruito guardando l'export.

        L'adapter crea un parametro JUCE per ogni parametro RNBO visibile e
        gli da' come identificativo un hash del nome (i nomi veri sono troppo
        lunghi per certe DAW). Rifacendo lo stesso hash ritrovo, per ogni
        parametro RNBO, il suo gemello lato DAW.                            */
    std::unordered_map<std::string, juce::AudioProcessorParameter*> hostById;
    for (auto* p : getParameters())
        if (auto* withId = dynamic_cast<juce::AudioProcessorParameterWithID*> (p))
            hostById[withId->paramID.toStdString()] = p;

    for (RNBO::ParameterIndex i = 0; i < _rnboObject.getNumParameters(); ++i)
    {
        Target t;
        t.index = i;

        for (int versionHint = 0; versionHint <= 1 && t.hostParameter == nullptr; ++versionHint)
        {
            const auto id = RNBO::paramIdForRNBOParam (_rnboObject, i, versionHint).getParamID().toStdString();
            const auto found = hostById.find (id);
            if (found != hostById.end())
                t.hostParameter = found->second;
        }

        parametersByName[_rnboObject.getParameterId (i)] = t;
    }

    stateNotifier.callback = [this] { if (onStateReplaced) onStateReplaced(); };
}

//==============================================================================
// Lo stato dell'interfaccia

juce::String GloboProcessor::getUiState() const
{
    const juce::ScopedLock lock (uiStateLock);
    return uiState;
}

void GloboProcessor::setUiState (const juce::String& newState)
{
    const juce::ScopedLock lock (uiStateLock);
    uiState = newState;
}

juce::String GloboProcessor::getParameterValuesAsJson()
{
    nlohmann::json values = nlohmann::json::object();
    for (const auto& entry : parametersByName)
        values[entry.first] = static_cast<double> (_rnboObject.getParameterValue (entry.second.index));
    return juce::String (values.dump());
}

/*  Cosa finisce nel progetto della DAW.

    L'adapter di Cycling salva gia' tutti i parametri RNBO. Qui il suo
    blocco viene messo dentro una busta insieme allo stato dell'interfaccia:

        'GLBO'  versione  lunghezza  [ blocco dell'adapter ]  [ stato UI ]
                [ larghezza e altezza della finestra ]

    I pezzi in coda sono facoltativi in lettura: uno stato scritto prima che
    esistessero si carica lo stesso, e quel pezzo resta al suo default.

    Uno stato senza la sigla in testa e' quello scritto dalla prima versione
    del plugin, quando la busta non c'era: lo si passa all'adapter cosi'
    com'e', e l'interfaccia riparte dai suoi default.                       */
namespace
{
    const int stateMagic   = 0x4f424c47;   // 'GLBO'
    const int stateVersion = 1;
}

void GloboProcessor::getStateInformation (juce::MemoryBlock& destData)
{
    juce::MemoryBlock engine;
    RNBO::JuceAudioProcessor::getStateInformation (engine);

    juce::MemoryOutputStream out (destData, false);
    out.writeInt (stateMagic);
    out.writeInt (stateVersion);
    out.writeInt64 (static_cast<juce::int64> (engine.getSize()));
    out.write (engine.getData(), engine.getSize());
    out.writeString (getUiState());
    out.writeInt (getEditorWidth());
    out.writeInt (getEditorHeight());
}

void GloboProcessor::setStateInformation (const void* data, int sizeInBytes)
{
    juce::MemoryInputStream in (data, static_cast<size_t> (juce::jmax (0, sizeInBytes)), false);

    if (sizeInBytes >= 16 && in.readInt() == stateMagic)
    {
        in.readInt();                                        // versione: per ora una sola
        const auto engineSize = in.readInt64();

        if (engineSize < 0 || engineSize > in.getNumBytesRemaining())
            return;                                          // busta rovinata: non tocco niente

        juce::MemoryBlock engine;
        in.readIntoMemoryBlock (engine, static_cast<juce::pointer_sized_int> (engineSize));
        RNBO::JuceAudioProcessor::setStateInformation (engine.getData(), static_cast<int> (engine.getSize()));
        setUiState (in.readString());

        if (in.getNumBytesRemaining() >= 8)
        {
            const auto width  = in.readInt();
            const auto height = in.readInt();
            if (width > 100 && height > 100 && width < 10000 && height < 10000)
                setEditorSize (width, height);
        }
    }
    else
    {
        RNBO::JuceAudioProcessor::setStateInformation (data, sizeInBytes);
        setUiState ({});
    }

    stateNotifier.triggerAsyncUpdate();
}

bool GloboProcessor::setParameterByName (const juce::String& name, double value)
{
    const auto found = parametersByName.find (name.toStdString());
    if (found == parametersByName.end())
        return false;

    const auto& target = found->second;

    /*  Il valore va a RNBO cosi' com'e', in doppia precisione, e NON passando
        per il parametro della DAW. Quello lavora su un float normalizzato fra
        0 e 1: per un cursore non cambia niente, ma i parametri grp_spkN sono
        maschere di bit da 0 a 65535, e dopo un giro andata e ritorno in
        float 12345 puo' tornare 12344.998. Chi poi la decodifica dividendo
        per due leggerebbe un gruppo sbagliato.                             */
    _rnboObject.setParameterValue (target.index, static_cast<RNBO::ParameterValue> (value));

    // alla DAW basta sapere che e' cambiato: il valore lo rilegge da RNBO
    if (target.hostParameter != nullptr)
        target.hostParameter->sendValueChangedMessageToListeners (
            static_cast<float> (_rnboObject.convertToNormalizedParameterValue (target.index, value)));

    return true;
}

void GloboProcessor::handleMessageEvent (const RNBO::MessageEvent& event)
{
    // l'adapter usa questo canale anche per conto suo (la latenza): prima lui
    RNBO::JuceAudioProcessor::handleMessageEvent (event);

    if (! onPatcherMessage)
        return;

    juce::Array<juce::var> values;

    switch (event.getType())
    {
        case RNBO::MessageEvent::Type::Number:
            values.add (static_cast<double> (event.getNumValue()));
            break;

        case RNBO::MessageEvent::Type::List:
            if (auto list = event.getListValue())
                for (size_t i = 0; i < list->length; ++i)
                    values.add (static_cast<double> ((*list)[i]));
            break;

        case RNBO::MessageEvent::Type::Bang:
        case RNBO::MessageEvent::Type::Invalid:
        case RNBO::MessageEvent::Type::Max_Type:
        default:
            break;
    }

    onPatcherMessage (juce::String (_rnboObject.resolveTag (event.getTag())), values);
}

juce::AudioProcessorEditor* GloboProcessor::createEditor()
{
    return new GloboEditor (*this);
}
