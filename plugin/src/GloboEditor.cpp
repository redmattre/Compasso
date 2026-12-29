#include "GloboEditor.h"
#include "GloboUIData.h"
#include "GloboPresets.h"

namespace
{
   #if defined (COMPASSO_UI_DEV)
    // Solo sviluppo: la pagina arriva da un server locale, cosi' si modifica
    // l'interfaccia a plugin aperto senza ricompilare. Per esempio, dalla
    // cartella user-interface:   python3 -m http.server 3000
    const juce::String devServer = "http://localhost:3000/";
   #endif

    const char* mimeFor (const juce::String& extension)
    {
        static const std::pair<const char*, const char*> table[] = {
            { "html", "text/html" },      { "htm",  "text/html" },
            { "css",  "text/css" },       { "js",   "text/javascript" },
            { "mjs",  "text/javascript" },{ "json", "application/json" },
            { "svg",  "image/svg+xml" },  { "png",  "image/png" },
            { "jpg",  "image/jpeg" },     { "jpeg", "image/jpeg" },
            { "webp", "image/webp" },     { "gif",  "image/gif" },
            { "ico",  "image/vnd.microsoft.icon" },
            { "woff", "font/woff" },      { "woff2","font/woff2" },
            { "ttf",  "font/ttf" },       { "otf",  "font/otf" },
            { "wasm", "application/wasm" },{ "txt", "text/plain" },
        };

        for (const auto& row : table)
            if (extension == row.first)
                return row.second;

        return "application/octet-stream";
    }
}

bool GloboEditor::Browser::pageAboutToLoad (const juce::String& url)
{
    // la pagina e' una sola: niente navigazione verso l'esterno
    if (url.startsWith (getResourceProviderRoot()))
        return true;
   #if defined (COMPASSO_UI_DEV)
    if (url.startsWith (devServer))
        return true;
   #endif
    return false;
}

// quello che la pagina deve sapere per ripartire da dov'era
juce::var GloboEditor::currentStateFor (GloboProcessor& p)
{
    juce::DynamicObject::Ptr data (new juce::DynamicObject());
    data->setProperty ("state",  p.getUiState());                 // testo JSON, o vuoto
    data->setProperty ("params", p.getParameterValuesAsJson());   // testo JSON
    data->setProperty ("shared", p.getSharedGroupsAsJson());      // i gruppi condivisi, testo JSON
    data->setProperty ("sync",   p.getSyncInfo());                // per la scheda Network
    return juce::var (data.get());
}

GloboEditor::GloboEditor (GloboProcessor& p)
    : juce::AudioProcessorEditor (&p)
    , processor (p)
    , uiZipStream (GloboUIData::globo_ui_zip, static_cast<size_t> (GloboUIData::globo_ui_zipSize), false)
    , uiZip (&uiZipStream, false)
    , browser (juce::WebBrowserComponent::Options{}
                   .withBackend (juce::WebBrowserComponent::Options::Backend::webview2)
                   .withWinWebView2Options (juce::WebBrowserComponent::Options::WinWebView2{}
                       .withUserDataFolder (juce::File::getSpecialLocation (juce::File::tempDirectory)
                                                .getChildFile ("CompassoWebView")))
                   .withNativeIntegrationEnabled()
                   .withKeepPageLoadedWhenBrowserIsHidden()
                   .withInitialisationData ("globo", currentStateFor (p))
                   .withEventListener ("globoSend",  [this] (juce::var payload) { fromPage (payload); })
                   .withEventListener ("globoState", [this] (juce::var text)    { processor.setUiState (text.toString()); })
                   .withEventListener ("globoSaveFile", [this] (juce::var m) { saveFileFromPage (m); })
                   .withEventListener ("globoPageReady", [this] (juce::var) { processor.resendSharedGroups(); })
                   .withEventListener ("globoWatch", [this] (juce::var m) { watchFromPage (m); })
                   .withEventListener ("globoPresetList", [this] (juce::var)
                   {
                       juce::DynamicObject::Ptr message (new juce::DynamicObject());
                       message->setProperty ("items", GloboPresets::list());
                       browser.emitEventIfBrowserIsVisible ("globoPresetItems", juce::var (message.get()));
                   })
                   .withEventListener ("globoPresetRead", [this] (juce::var m) { presetReadFromPage (m); })
                   .withEventListener ("globoPresetSave", [this] (juce::var m) { presetSaveFromPage (m); })
                   .withEventListener ("globoPresetOpen", [this] (juce::var)   { presetOpenFromPage(); })
                   .withEventListener ("globoGesture", [this] (juce::var m)
                   {
                       processor.setParameterGesture (m.getProperty ("name", {}).toString(),
                                                      static_cast<bool> (m.getProperty ("on", false)));
                   })
                   .withEventListener ("globoShare", [this] (juce::var m)
                   {
                       processor.shareGroup (m.getProperty ("group", {}).toString(),
                                             m.getProperty ("payload", {}).toString());
                   })
                   .withEventListener ("globoWanted", [this] (juce::var m)
                   {
                       processor.setGroupWanted (m.getProperty ("group", {}).toString(),
                                                 static_cast<bool> (m.getProperty ("wanted", true)));
                   })
                   .withEventListener ("globoSyncSet", [this] (juce::var m)
                   {
                       processor.setSyncConfig (static_cast<bool> (m.getProperty ("enabled", true)),
                                                static_cast<int> (m.getProperty ("basePort", GloboSync::defaultBasePort)));
                   })
                   .withResourceProvider ([this] (const juce::String& url) { return getResource (url); }))
{
    addAndMakeVisible (browser);

    processor.onPatcherMessage = [this] (const juce::String& tag, const juce::Array<juce::var>& values)
    {
        toPage (tag, values);
    };

    processor.onStateReplaced = [this]
    {
        browser.emitEventIfBrowserIsVisible ("globoRestore", currentStateFor (processor));
    };

    processor.onSharedGroup = [this] (const juce::String& group, const juce::String& payload)
    {
        juce::DynamicObject::Ptr message (new juce::DynamicObject());
        message->setProperty ("group", group);
        message->setProperty ("payload", payload);
        browser.emitEventIfBrowserIsVisible ("globoShared", juce::var (message.get()));
    };

    processor.onSyncInfoChanged = [this]
    {
        browser.emitEventIfBrowserIsVisible ("globoSyncInfo", processor.getSyncInfo());
    };

    // La misura la ricorda il processore: si riapre grande com'era stata
    // lasciata, non com'e' scritto qui. Va letta PRIMA di setSize, perche'
    // setSize chiama resized(), che la riscrive.
    const auto width  = processor.getEditorWidth();
    const auto height = processor.getEditorHeight();
    setResizable (true, true);
    setResizeLimits (560, 400, 2600, 1800);
    setSize (width, height);

   #if defined (COMPASSO_UI_DEV)
    browser.goToURL (devServer);
   #else
    browser.goToURL (juce::WebBrowserComponent::getResourceProviderRoot());
   #endif
}

GloboEditor::~GloboEditor()
{
    stopTimer();
    processor.onPatcherMessage  = nullptr;
    processor.onStateReplaced   = nullptr;
    processor.onSharedGroup     = nullptr;
    processor.onSyncInfoChanged = nullptr;
}

void GloboEditor::paint (juce::Graphics& g)
{
    g.fillAll (juce::Colours::white);
}

void GloboEditor::resized()
{
    browser.setBounds (getLocalBounds());
    processor.setEditorSize (getWidth(), getHeight());
}

// pagina -> motore:  { name: "renderer/spread", args: [ 12.5 ] }
void GloboEditor::fromPage (const juce::var& payload)
{
    const auto name = payload.getProperty ("name", {}).toString();
    const auto args = payload.getProperty ("args", {});

    if (name.isEmpty() || ! args.isArray() || args.size() < 1)
        return;

    const auto& first = args[0];
    if (! (first.isDouble() || first.isInt() || first.isInt64() || first.isBool()))
        return;

    if (! processor.setParameterByName (name, static_cast<double> (first)))
    {
        // nome sconosciuto: lo dico alla pagina, che lo scrive nella console.
        // E' il primo posto dove guardare dopo aver rinominato un parametro.
        toPage ("__sconosciuto", { juce::var (name) });
        return;
    }

    // l'ha scritto la pagina: non glielo si rimanda come "cambiato"
    const auto it = watched.find (name);
    if (it != watched.end())
        processor.getParameterByName (name, it->second);
}

// La pagina dice quali parametri vuole sapere quando cambiano da soli.
void GloboEditor::watchFromPage (const juce::var& request)
{
    watched.clear();
    const auto names = request.getProperty ("names", {});
    if (names.isArray())
        for (const auto& n : *names.getArray())
        {
            double value = 0.0;
            const auto name = n.toString();
            if (processor.getParameterByName (name, value))
                watched[name] = value;
        }

    if (watched.empty())
        stopTimer();
    else
        startTimerHz (60);
}

void GloboEditor::timerCallback()
{
    juce::Array<juce::var> changed;
    for (auto& [name, last] : watched)
    {
        double value = 0.0;
        if (processor.getParameterByName (name, value) && value != last)
        {
            last = value;
            changed.add (juce::Array<juce::var> { juce::var (name), juce::var (value) });
        }
    }

    if (changed.isEmpty())
        return;

    juce::DynamicObject::Ptr message (new juce::DynamicObject());
    message->setProperty ("changed", juce::var (changed));
    browser.emitEventIfBrowserIsVisible ("globoParams", juce::var (message.get()));
}

// La pagina chiede di salvare un testo in un file scelto dall'utente.
void GloboEditor::saveFileFromPage (const juce::var& request)
{
    const auto suggested = request.getProperty ("name", "file.json").toString();
    const auto text      = request.getProperty ("text", {}).toString();
    const auto extension = suggested.fromLastOccurrenceOf (".", false, false);

    const auto reply = [this] (bool ok, const juce::String& name)
    {
        juce::DynamicObject::Ptr message (new juce::DynamicObject());
        message->setProperty ("ok", ok);
        message->setProperty ("name", name);
        browser.emitEventIfBrowserIsVisible ("globoFileSaved", juce::var (message.get()));
    };

    fileChooser = std::make_unique<juce::FileChooser> (
        "Save",
        juce::File::getSpecialLocation (juce::File::userDocumentsDirectory).getChildFile (suggested),
        extension.isNotEmpty() ? "*." + extension : juce::String ("*"));

    juce::Component::SafePointer<GloboEditor> safeThis (this);

    fileChooser->launchAsync (juce::FileBrowserComponent::saveMode
                                | juce::FileBrowserComponent::canSelectFiles
                                | juce::FileBrowserComponent::warnAboutOverwriting,
                              [safeThis, reply, text, extension] (const juce::FileChooser& chooser)
    {
        if (safeThis == nullptr)
            return;                                       // la finestra del plugin e' stata chiusa

        auto file = chooser.getResult();
        if (file == juce::File())
        {
            reply (false, {});                            // annullato
            return;
        }

        if (file.getFileExtension().isEmpty() && extension.isNotEmpty())
            file = file.withFileExtension (extension);

        reply (file.replaceWithText (text), file.getFileName());
    });
}

// --- preset su file ---------------------------------------------------------

void GloboEditor::presetText (bool ok, const juce::String& text, const juce::String& id,
                              const juce::String& name, const juce::String& category)
{
    juce::DynamicObject::Ptr message (new juce::DynamicObject());
    message->setProperty ("ok", ok);
    message->setProperty ("text", text);
    message->setProperty ("id", id);
    message->setProperty ("name", name);
    message->setProperty ("category", category);
    browser.emitEventIfBrowserIsVisible ("globoPresetText", juce::var (message.get()));
}

void GloboEditor::presetReadFromPage (const juce::var& request)
{
    const auto id = request.getProperty ("id", {}).toString();
    juce::String text, name, category;
    const auto ok = GloboPresets::read (id, text, name, category);
    presetText (ok, text, id, name, category);
}

// "Save Preset…": "Salva con nome" che parte dalla cartella dei preset
// dell'utente. La cartella scelta diventa la categoria.
void GloboEditor::presetSaveFromPage (const juce::var& request)
{
    auto suggested = request.getProperty ("name", "Untitled").toString().trim();
    suggested = juce::File::createLegalFileName (suggested.isEmpty() ? juce::String ("Untitled") : suggested);
    const auto text = request.getProperty ("text", {}).toString();

    const auto root = GloboPresets::userRoot();
    root.createDirectory();

    fileChooser = std::make_unique<juce::FileChooser> ("Save Preset", root.getChildFile (suggested + ".json"), "*.json");
    juce::Component::SafePointer<GloboEditor> safeThis (this);

    fileChooser->launchAsync (juce::FileBrowserComponent::saveMode
                                | juce::FileBrowserComponent::canSelectFiles
                                | juce::FileBrowserComponent::warnAboutOverwriting,
                              [safeThis, text] (const juce::FileChooser& chooser)
    {
        if (safeThis == nullptr)
            return;

        juce::DynamicObject::Ptr message (new juce::DynamicObject());
        auto file = chooser.getResult();
        bool ok = false;
        if (file != juce::File())
        {
            if (file.getFileExtension().isEmpty())
                file = file.withFileExtension ("json");
            ok = file.replaceWithText (text);
        }

        juce::String id, name, category;
        if (ok)
            GloboPresets::describe (file, id, name, category);

        message->setProperty ("ok", ok);
        message->setProperty ("id", id);
        message->setProperty ("name", name);
        message->setProperty ("category", category);
        safeThis->browser.emitEventIfBrowserIsVisible ("globoPresetSaved", juce::var (message.get()));
    });
}

// "Load Preset…": un file .json da qualunque cartella
void GloboEditor::presetOpenFromPage()
{
    const auto root = GloboPresets::userRoot();
    fileChooser = std::make_unique<juce::FileChooser> ("Load Preset",
        root.isDirectory() ? root : juce::File::getSpecialLocation (juce::File::userDocumentsDirectory), "*.json");
    juce::Component::SafePointer<GloboEditor> safeThis (this);

    fileChooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles,
                              [safeThis] (const juce::FileChooser& chooser)
    {
        if (safeThis == nullptr)
            return;

        const auto file = chooser.getResult();
        if (! file.existsAsFile())
        {
            safeThis->presetText (false, {}, {}, {}, {});
            return;
        }

        juce::String id, name, category;
        GloboPresets::describe (file, id, name, category);
        safeThis->presetText (true, file.loadFileAsString(), id, name, category);
    });
}

// motore -> pagina:  { tag: "out66", args: [ ... ] }
void GloboEditor::toPage (const juce::String& tag, const juce::Array<juce::var>& values)
{
    juce::DynamicObject::Ptr message (new juce::DynamicObject());
    message->setProperty ("tag", tag);
    message->setProperty ("args", juce::var (values));
    browser.emitEventIfBrowserIsVisible ("globoIn", juce::var (message.get()));
}

std::optional<GloboEditor::Resource> GloboEditor::getResource (const juce::String& url)
{
    auto path = url.upToFirstOccurrenceOf ("?", false, false)
                   .upToFirstOccurrenceOf ("#", false, false);
    path = juce::URL::removeEscapeChars (path);
    while (path.startsWithChar ('/'))
        path = path.substring (1);
    if (path.isEmpty())
        path = "index.html";

    const auto* entry = uiZip.getEntry (path);
    if (entry == nullptr)
        return std::nullopt;

    std::unique_ptr<juce::InputStream> stream (uiZip.createStreamForEntry (*entry));
    if (stream == nullptr)
        return std::nullopt;

    juce::MemoryBlock bytes;
    stream->readIntoMemoryBlock (bytes);

    Resource resource;
    resource.data.resize (bytes.getSize());
    std::memcpy (resource.data.data(), bytes.getData(), bytes.getSize());
    resource.mimeType = mimeFor (path.fromLastOccurrenceOf (".", false, false).toLowerCase());
    return resource;
}
