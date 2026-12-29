#include "GloboProcessor.h"
#include "GloboEditor.h"
#include "RNBO_BinaryData.h"

#ifdef RNBO_INCLUDE_DESCRIPTION_FILE
 #include <rnbo_description.h>
#endif

namespace
{
    /*  Un parametro con  @meta {"hidden":true}  nel patcher RNBO resta nel
        motore (la pagina lo scrive per nome, il suo valore finisce nel
        progetto) ma la DAW non lo vede: niente lane di automazione, niente
        cursore generico. Serve per quelli che solo l'interfaccia deve
        toccare: casse, subset, stati interni.
        L'adapter di RNBO conosce gia' "automate" (false = visibile ma non
        automatizzabile) e "notify"; "hidden" lo aggiungiamo noi, qui.     */
    class GloboParameterFactory : public RNBO::JuceAudioParameterFactory
    {
    public:
        using RNBO::JuceAudioParameterFactory::JuceAudioParameterFactory;
        using RNBO::JuceAudioParameterFactory::create;

    protected:
        juce::AudioProcessorParameter* create (RNBO::CoreObject& rnboObject,
                                               RNBO::ParameterIndex index,
                                               const RNBO::ParameterInfo& info,
                                               int versionHint,
                                               const nlohmann::json& meta) override
        {
            const std::string key = "hidden";
            if (meta.is_object() && meta.contains (key) && meta[key].is_boolean() && meta[key].get<bool>())
                return nullptr;

            return RNBO::JuceAudioParameterFactory::create (rnboObject, index, info, versionHint, meta);
        }
    };
}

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
    // la fabbrica serve solo dentro il costruttore della base: un temporaneo basta
    : RNBO::JuceAudioProcessor (patcherDescription, presets, data,
                                std::make_unique<GloboParameterFactory> (patcherDescription).get())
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

    /*  La sincronizzazione parte dal thread dei messaggi, non da qui: certe
        DAW costruiscono il plugin su un thread loro, e tutto cio' che riguarda
        GloboSync deve stare su uno solo. Lo stesso passaggio serve quando la
        DAW carica uno stato: prima si sistema la sincronizzazione, poi si
        avvisa la finestra. */
    sync.onGroup = [this] (const juce::String& group, const GloboSync::Group& g)
    {
        if (group == "network")
        {
            // un'altra istanza ha cambiato porta: la si segue
            const auto message = nlohmann::json::parse (g.payload.toStdString(), nullptr, false);
            if (message.is_object() && message.contains ("basePort") && message["basePort"].is_number())
            {
                const auto port = message["basePort"].get<int>();
                if (port != syncBasePort)
                {
                    syncBasePort = port;
                    restartSync();
                }
            }
            refreshSyncMirror();
            return;
        }

        applyGroupToEngine (g.payload);
        refreshSyncMirror();
        if (onSharedGroup)
            onSharedGroup (group, g.payload);
    };

    sync.onPeersChanged = [this] { if (onSyncInfoChanged) onSyncInfoChanged(); };

    stateNotifier.callback = [this]
    {
        juce::String pending;
        bool hasPending = false;
        {
            const juce::ScopedLock lock (syncLock);
            hasPending = hasSyncStatePending;
            pending = syncStatePending;
            hasSyncStatePending = false;
            syncStatePending.clear();
        }

        if (hasPending)
        {
            applySyncState (pending);          // un progetto caricato
            if (onStateReplaced)
                onStateReplaced();
        }
        else if (! sync.isRunning() && syncEnabled)
        {
            restartSync();                     // la prima partenza
        }
    };

    stateNotifier.triggerAsyncUpdate();
}

//==============================================================================
// Sincronizzazione fra istanze

void GloboProcessor::restartSync()
{
    if (syncEnabled)
        sync.start (syncBasePort);
    else
        sync.stop();

    refreshSyncMirror();
    if (onSyncInfoChanged)
        onSyncInfoChanged();
}

void GloboProcessor::shareGroup (const juce::String& group, const juce::String& payloadJson)
{
    sync.publish (group, payloadJson);
    refreshSyncMirror();
}

void GloboProcessor::setGroupWanted (const juce::String& group, bool wanted)
{
    if (sync.isWanted (group) == wanted)
        return;

    sync.setWanted (group, wanted);
    refreshSyncMirror();
}

void GloboProcessor::setSyncConfig (bool enabled, int basePort)
{
    basePort = juce::jlimit (1024, 65535 - GloboSync::portRange, basePort);

    if (enabled == syncEnabled && basePort == syncBasePort)
        return;

    if (syncEnabled && enabled && basePort != syncBasePort && sync.isRunning())
    {
        // l'annuncio parte dalla porta VECCHIA, dove le altre ascoltano ancora
        nlohmann::json message;
        message["basePort"] = basePort;
        sync.publish ("network", juce::String (message.dump()));
    }

    syncEnabled  = enabled;
    syncBasePort = basePort;
    restartSync();
}

/*  Un gruppo arrivato da un'altra istanza, scritto nel motore di questa.
    Funziona a finestra chiusa: non passa dalla pagina. */
void GloboProcessor::applyGroupToEngine (const juce::String& payloadJson)
{
    const auto message = nlohmann::json::parse (payloadJson.toStdString(), nullptr, false);
    if (! message.is_object())
        return;

    if (message.contains ("params") && message["params"].is_object())
        for (const auto& item : message["params"].items())
            if (item.value().is_number())
                setParameterByName (juce::String (item.key()), item.value().get<double>());

    /*  "remap": per i parametri il cui valore giusto dipende da com'e' messa
        QUESTA istanza. L'esempio e' l'uscita ambisonica: "passa ad ambiX"
        vuol dire algoritmo 2 per chi e' in ambisonico (2 o 3) e niente per
        chi e' in VBAP. Chi manda scrive { "3": 2 }: se vale 3, mettilo a 2. */
    if (message.contains ("remap") && message["remap"].is_object())
    {
        for (const auto& item : message["remap"].items())
        {
            const auto found = parametersByName.find (item.key());
            if (found == parametersByName.end() || ! item.value().is_object())
                continue;

            const auto current = juce::roundToInt (_rnboObject.getParameterValue (found->second.index));
            const auto key = std::to_string (current);

            if (item.value().contains (key) && item.value()[key].is_number())
                setParameterByName (juce::String (item.key()), item.value()[key].get<double>());
        }
    }
}

/*  La pagina si e' appena caricata e chiede i gruppi condivisi.

    Non basta averglieli dati alla creazione della finestra: un'istanza appena
    aggiunta al progetto riceve i gruppi dalle altre pochi istanti dopo essere
    nata, quando la sua finestra esiste gia' ma la pagina si sta ancora
    caricando, e quell'avviso andava perso.

    Li si riscrive anche nel motore: partendo, la pagina ci ha appena mandato
    il suo stato iniziale, che per un'istanza nuova e' quello di default.     */
void GloboProcessor::resendSharedGroups()
{
    for (const auto& name : sync.getGroupNames())
    {
        if (name == "network")
            continue;

        const auto payload = sync.get (name).payload;
        applyGroupToEngine (payload);
        if (onSharedGroup)
            onSharedGroup (name, payload);
    }

    if (onSyncInfoChanged)
        onSyncInfoChanged();
}

juce::String GloboProcessor::getSharedGroupsAsJson() const
{
    nlohmann::json all = nlohmann::json::object();
    for (const auto& name : sync.getGroupNames())
        if (name != "network")
            all[name.toStdString()] = sync.get (name).payload.toStdString();
    return juce::String (all.dump());
}

juce::var GloboProcessor::getSyncInfo() const
{
    juce::DynamicObject::Ptr info (new juce::DynamicObject());
    info->setProperty ("enabled",  syncEnabled);
    info->setProperty ("running",  sync.isRunning());
    info->setProperty ("basePort", syncBasePort);
    info->setProperty ("port",     sync.getPort());
    info->setProperty ("peers",    sync.getNumPeers());
    info->setProperty ("maxInstances", GloboSync::portRange);
    return juce::var (info.get());
}

// Cio' che della sincronizzazione finisce nel progetto: se e' accesa, su che
// porta, quali gruppi qui sono stray, e i gruppi stessi con la loro versione.
void GloboProcessor::refreshSyncMirror()
{
    nlohmann::json state;
    state["enabled"]  = syncEnabled;
    state["basePort"] = syncBasePort;

    auto groups = nlohmann::json::object();
    for (const auto& name : sync.getGroupNames())
    {
        const auto g = sync.get (name);
        groups[name.toStdString()] = { { "rev",     std::to_string (g.revision) },
                                       { "origin",  g.origin.toStdString() },
                                       { "payload", g.payload.toStdString() } };
    }
    state["groups"] = groups;

    auto declined = nlohmann::json::array();
    for (const auto& name : sync.getDeclinedGroups())
        declined.push_back (name.toStdString());
    state["declined"] = declined;

    const juce::ScopedLock lock (syncLock);
    syncStateForSaving = juce::String (state.dump());
}

void GloboProcessor::applySyncState (const juce::String& json)
{
    const auto state = nlohmann::json::parse (json.toStdString(), nullptr, false);

    // si riparte da "tutto global", poi si riapplica cio' che dice lo stato
    for (const auto& name : sync.getDeclinedGroups())
        sync.setWanted (name, true);

    if (state.is_object())
    {
        if (state.contains ("enabled") && state["enabled"].is_boolean())
            syncEnabled = state["enabled"].get<bool>();
        if (state.contains ("basePort") && state["basePort"].is_number())
            syncBasePort = juce::jlimit (1024, 65535 - GloboSync::portRange, state["basePort"].get<int>());

        if (state.contains ("declined") && state["declined"].is_array())
            for (const auto& name : state["declined"])
                if (name.is_string())
                    sync.setWanted (juce::String (name.get<std::string>()), false);

        if (state.contains ("groups") && state["groups"].is_object())
        {
            for (const auto& item : state["groups"].items())
            {
                const auto& saved = item.value();
                if (! saved.is_object() || ! saved.contains ("payload") || ! saved["payload"].is_string())
                    continue;

                GloboSync::Group g;
                g.payload  = juce::String (saved["payload"].get<std::string>());
                g.origin   = juce::String (saved.value ("origin", std::string()));
                g.revision = juce::String (saved.value ("rev", std::string ("0"))).getLargeIntValue();
                sync.restore (juce::String (item.key()), g);
            }
        }
    }

    restartSync();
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
                [ larghezza e altezza della finestra ]  [ sincronizzazione ]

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

    const juce::ScopedLock lock (syncLock);
    out.writeString (syncStateForSaving);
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

        juce::String savedSync;
        if (! in.isExhausted())
            savedSync = in.readString();

        const juce::ScopedLock lock (syncLock);
        syncStatePending = savedSync;
        hasSyncStatePending = true;
    }
    else
    {
        RNBO::JuceAudioProcessor::setStateInformation (data, sizeInBytes);
        setUiState ({});

        const juce::ScopedLock lock (syncLock);
        syncStatePending.clear();
        hasSyncStatePending = true;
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

bool GloboProcessor::getParameterByName (const juce::String& name, double& value)
{
    const auto found = parametersByName.find (name.toStdString());
    if (found == parametersByName.end())
        return false;

    value = static_cast<double> (_rnboObject.getParameterValue (found->second.index));
    return true;
}

bool GloboProcessor::setParameterGesture (const juce::String& name, bool begin)
{
    const auto found = parametersByName.find (name.toStdString());
    if (found == parametersByName.end() || found->second.hostParameter == nullptr)
        return false;

    if (begin)
        found->second.hostParameter->beginChangeGesture();
    else
        found->second.hostParameter->endChangeGesture();
    return true;
}

const juce::String GloboProcessor::getProgramName (int index)
{
    return index == 0 ? juce::String ("Init") : RNBO::JuceAudioProcessor::getProgramName (index);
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
