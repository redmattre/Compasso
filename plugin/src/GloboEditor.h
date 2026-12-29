#pragma once

#include <juce_gui_extra/juce_gui_extra.h>
#include "GloboProcessor.h"

/*  La finestra del plugin: una pagina web e nient'altro.

    La pagina e' la stessa cartella che in Max carica jweb. Viene servita da
    uno zip incluso nel binario (lo prepara CMake), quindi il plugin non ha
    file accanto e non ha bisogno di rete.

    Fra pagina e motore passano due soli tipi di messaggio:

        "globoSend"  { name, args }   la pagina scrive un parametro per nome
        "globoIn"    { tag,  args }   un messaggio uscito dal patcher

    Dal lato della pagina li traduce js/host-bridge.js in window.max.outlet
    e window.max.bindInlet, cioe' nelle stesse funzioni che offre jweb.

    Questa finestra viene distrutta a ogni chiusura. Perche' si riapra
    com'era, alla pagina vengono consegnati, nel momento in cui nasce, lo
    stato che aveva lasciato e i valori che il motore ha adesso; e ogni
    volta che lo stato cambia la pagina lo riconsegna:

        initialisationData.globo  { state, params }   alla nascita
        "globoState"    testo                         la pagina salva
        "globoRestore"  { state, params }             la DAW ha caricato altro

    E un servizio che la pagina da sola non puo' farsi: scrivere un file dove
    vuole l'utente. La pagina manda un nome proposto e un testo, qui si apre
    "Salva con nome" e si scrive. Cosa ci sia nel testo non riguarda il C++.

        "globoSaveFile"   { name, text }              la pagina chiede
        "globoFileSaved"  { ok, name }                com'e' andata

    I parametri che cambiano senza passare dalla pagina (automazione della
    DAW, cursori generici dell'host, setparam nel patcher). RNBO non avvisa
    di questi cambi chi li ha scritti dall'esterno, quindi qui li si
    CONTROLLA: l'elenco lo manda la pagina, e sessanta volte al
    secondo si confronta il valore del motore con l'ultimo noto. Quelli
    scritti dalla pagina aggiornano l'ultimo noto, quindi non tornano
    indietro. Anche qui nessun parametro e' nominato.

        "globoPresetList"  {}                     -> "globoPresetItems" { items }
        "globoPresetRead"  { id }                 -> "globoPresetText"  { ok, text, id, name, category }
        "globoPresetSave"  { name, text }         -> "globoPresetSaved" { ok, id, name, category }
        "globoPresetOpen"  {}                     -> "globoPresetText"
    I preset su file: qui solo elenco, lettura, scrittura e finestre di
    dialogo (vedi GloboPresets.h); il contenuto lo conosce la pagina.

        "globoWatch"    { names: [ ... ] }            la pagina dice cosa guardare
        "globoParams"   { changed: [[nome, valore]] } cosa e' cambiato
        "globoGesture"  { name, on }                  inizio/fine di un gesto */
class GloboEditor : public juce::AudioProcessorEditor,
                    private juce::Timer
{
public:
    explicit GloboEditor (GloboProcessor&);
    ~GloboEditor() override;

    void paint (juce::Graphics&) override;
    void resized() override;

private:
    using Resource = juce::WebBrowserComponent::Resource;

    void fromPage (const juce::var& payload);
    void watchFromPage (const juce::var& request);
    void timerCallback() override;
    void toPage (const juce::String& tag, const juce::Array<juce::var>& values);
    static juce::var currentStateFor (GloboProcessor&);
    void saveFileFromPage (const juce::var& request);
    void presetReadFromPage (const juce::var& request);
    void presetSaveFromPage (const juce::var& request);
    void presetOpenFromPage();
    void presetText (bool ok, const juce::String& text, const juce::String& id,
                     const juce::String& name, const juce::String& category);
    std::optional<Resource> getResource (const juce::String& url);

    struct Browser : juce::WebBrowserComponent
    {
        using juce::WebBrowserComponent::WebBrowserComponent;
        bool pageAboutToLoad (const juce::String& url) override;
    };

    GloboProcessor& processor;

    // lo zip dell'interfaccia: va costruito prima del browser, che lo legge
    juce::MemoryInputStream uiZipStream;
    juce::ZipFile uiZip;

    Browser browser;

    // i parametri da tenere d'occhio, con l'ultimo valore noto
    std::map<juce::String, double> watched;

    // la finestra "Salva con nome": deve restare viva finche' e' aperta
    std::unique_ptr<juce::FileChooser> fileChooser;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (GloboEditor)
};
