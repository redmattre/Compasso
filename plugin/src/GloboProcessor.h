#pragma once

#include "RNBO.h"
#include "RNBO_JuceAudioProcessor.h"
#include "GloboSync.h"
#include <json/json.hpp>
#include <atomic>
#include <functional>
#include <unordered_map>
#include <string>

/*  Il processore del plugin.

    Tutto l'audio e tutti i parametri vengono dall'export RNBO, attraverso
    l'adapter di Cycling (RNBO::JuceAudioProcessor): numero di canali,
    elenco dei parametri, salvataggio dei parametri nel progetto della DAW.
    Qui sopra si aggiungono le due cose che servono all'interfaccia, e sono
    le stesse due che in Max fa jweb:

      - scrivere un parametro chiamandolo PER NOME   (pagina -> motore)
      - ricevere i messaggi che escono dal patcher   (motore -> pagina)

    piu' una terza, che in Max non serve perche' li' la pagina non muore mai:

      - custodire lo stato dell'interfaccia. La finestra di un plugin viene
        distrutta a ogni chiusura e ricostruita a ogni apertura: quello che
        deve sopravvivere sta qui, e finisce nel progetto insieme ai
        parametri. Per questo codice e' un testo opaco: cosa contiene lo
        decide la pagina (js/session.js).

    e una quarta, che riguarda le altre istanze del plugin:

      - la sincronizzazione dei gruppi "global" (l'impianto, il pannello
        Audio). Il trasporto e' in GloboSync; qui si decide cosa farne.
        Sta nel processore e non nella pagina perche' un'istanza deve
        ricevere anche a finestra chiusa. Un gruppo arriva come testo JSON
        preparato dalla pagina dell'istanza che l'ha modificato:

            { "state":  ...,                 lo stato dell'interfaccia, opaco
              "params": { nome: valore },    da scrivere nel motore cosi' come sono
              "remap":  { nome: { "da": a } } }   "se il parametro vale da, mettilo ad a"

        Anche qui nessun parametro e' nominato: i nomi li porta il messaggio.

    Nessun parametro e' nominato in questo codice. L'elenco si legge
    dall'export quando il plugin parte: aggiungere, togliere o rinominare
    un parametro in RNBO non richiede di toccare niente qui.               */
class GloboProcessor : public RNBO::JuceAudioProcessor
{
public:
    static GloboProcessor* create();

    GloboProcessor (const nlohmann::json& patcherDescription,
                    const nlohmann::json& presets,
                    const RNBO::BinaryData& data);

    juce::AudioProcessorEditor* createEditor() override;
    bool hasEditor() const override { return true; }

    /** Scrive un parametro RNBO dato il suo nome completo, quello che si vede
        in Max ("renderer/spread", "spk_parameters/spk3_az", "scalespeed").
        Il valore e' nelle unita' del parametro, non normalizzato.
        Ritorna false se un parametro con quel nome non esiste.
        Da chiamare sul thread dei messaggi.                                */
    bool setParameterByName (const juce::String& name, double value);

    /** Il valore che un parametro ha adesso nel motore, nelle sue unita'.
        Ritorna false se un parametro con quel nome non esiste.            */
    bool getParameterByName (const juce::String& name, double& value);

    /** La pagina comincia (begin = true) o finisce di toccare un parametro:
        lo si dice alla DAW, che in Touch/Latch scrive la curva solo fra
        l'inizio e la fine di un gesto. Da chiamare sul thread dei messaggi. */
    bool setParameterGesture (const juce::String& name, bool begin);

    /** Chiamata, sul thread dei messaggi, per ogni messaggio che esce da un
        [outport] o da un [out] del patcher. tag e' il nome della porta
        ("out66", oppure il nome dato a [outport]).                         */
    std::function<void (const juce::String& tag, const juce::Array<juce::var>& values)> onPatcherMessage;

    /** Lo stato dell'interfaccia, cosi' come la pagina l'ha consegnato. */
    juce::String getUiState() const;
    void setUiState (const juce::String& newState);

    /** Tutti i parametri RNBO con il valore che hanno adesso, come testo
        JSON { "nome": valore, ... }. La pagina lo usa, nascendo, per sapere
        cosa il motore ha gia' e non rimandarglielo.                        */
    juce::String getParameterValuesAsJson();

    /** La misura della finestra. Sta qui e non nella finestra per lo stesso
        motivo dello stato: la finestra muore a ogni chiusura. Finisce
        anche nel progetto, cosi' ogni istanza ricorda la sua.             */
    static constexpr int defaultEditorWidth  = 720;
    static constexpr int defaultEditorHeight = 400;
    int getEditorWidth() const   { return editorWidth.load(); }
    int getEditorHeight() const  { return editorHeight.load(); }
    void setEditorSize (int width, int height)   { editorWidth = width; editorHeight = height; }

    /** Chiamata, sul thread dei messaggi, quando la DAW ha sostituito lo
        stato del plugin (apertura di un progetto, richiamo di un preset). */
    std::function<void()> onStateReplaced;

    //==========================================================================
    // Sincronizzazione fra istanze. Tutto sul thread dei messaggi.

    /** La pagina ha modificato un gruppo "global": parte verso le altre istanze. */
    void shareGroup (const juce::String& group, const juce::String& payloadJson);

    /** Global (true) o stray (false) per un gruppo, su questa istanza. */
    void setGroupWanted (const juce::String& group, bool wanted);

    /** Accende o spegne la sincronizzazione e ne cambia la porta base. Un
        cambio di porta viene prima annunciato alle altre istanze, che si
        spostano anche loro: altrimenti non ci si troverebbe piu'. */
    void setSyncConfig (bool enabled, int basePort);

    /** { "gruppo": "testo del gruppo", ... } con i gruppi condivisi che
        questa istanza ha in memoria. Per la pagina che nasce. */
    juce::String getSharedGroupsAsJson() const;
    void resendSharedGroups();                 // la pagina e' pronta: glieli si riconsegna

    /** Acceso/spento, porte, quante altre istanze si vedono. Per la scheda Network. */
    juce::var getSyncInfo() const;

    /** E' arrivato un gruppo da un'altra istanza (gia' applicato al motore). */
    std::function<void (const juce::String& group, const juce::String& payloadJson)> onSharedGroup;

    /** E' cambiato qualcosa di cio' che getSyncInfo() racconta. */
    std::function<void()> onSyncInfoChanged;

    void handleMessageEvent (const RNBO::MessageEvent& event) override;

    /** L'unico program e' lo stato iniziale di RNBO: la DAW lo mostra come
        "Init" (l'adattatore di Cycling scrive "inital"). */
    const juce::String getProgramName (int index) override;
    void getStateInformation (juce::MemoryBlock& destData) override;
    void setStateInformation (const void* data, int sizeInBytes) override;

private:
    struct Target
    {
        RNBO::ParameterIndex index = 0;
        juce::AudioProcessorParameter* hostParameter = nullptr;   // puo' mancare
    };
    std::unordered_map<std::string, Target> parametersByName;

    juce::CriticalSection uiStateLock;
    juce::String uiState;

    std::atomic<int> editorWidth  { defaultEditorWidth };
    std::atomic<int> editorHeight { defaultEditorHeight };

    // la DAW puo' chiamare setStateInformation da un thread suo: l'avviso
    // alla finestra deve arrivare su quello dei messaggi
    struct StateNotifier : juce::AsyncUpdater
    {
        std::function<void()> callback;
        void handleAsyncUpdate() override   { if (callback) callback(); }
    };
    StateNotifier stateNotifier;

    //==========================================================================
    GloboSync sync;
    bool syncEnabled  = true;
    int  syncBasePort = GloboSync::defaultBasePort;

    void applyGroupToEngine (const juce::String& payloadJson);
    void applySyncState (const juce::String& json);     // da un progetto caricato
    void restartSync();
    void refreshSyncMirror();                            // tiene aggiornato cio' che verra' salvato

    // getStateInformation e setStateInformation possono arrivare da un thread
    // della DAW; la sincronizzazione vive sul thread dei messaggi. In mezzo
    // ci sono questi due testi, protetti da un lucchetto.
    juce::CriticalSection syncLock;
    juce::String syncStateForSaving;
    juce::String syncStatePending;
    bool hasSyncStatePending = false;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (GloboProcessor)
};
