#include "GloboPresets.h"
#include "CompassoPresetData.h"

namespace
{
    const juce::String factoryPrefix = "factory:";
    const juce::String userPrefix    = "user:";

    // "Rotations/Slow orbit.json" -> categoria "Rotations", nome "Slow orbit"
    void split (const juce::String& relativePath, const juce::String& rootCategory,
                juce::String& name, juce::String& category)
    {
        const auto path = relativePath.replaceCharacter ('\\', '/');
        name = path.fromLastOccurrenceOf ("/", false, false).upToLastOccurrenceOf (".", false, false);
        category = path.containsChar ('/') ? path.upToFirstOccurrenceOf ("/", false, false) : rootCategory;
    }

    juce::var item (const juce::String& id, const juce::String& name, const juce::String& category, bool factory)
    {
        juce::DynamicObject::Ptr o (new juce::DynamicObject());
        o->setProperty ("id", id);
        o->setProperty ("name", name);
        o->setProperty ("category", category);
        o->setProperty ("factory", factory);
        return juce::var (o.get());
    }

    bool isPresetPath (const juce::String& path)
    {
        const auto p = path.replaceCharacter ('\\', '/');
        return p.endsWithIgnoreCase (".json")
            && ! p.startsWith (".") && ! p.contains ("/.")       // file nascosti, __MACOSX
            && ! p.startsWith ("__MACOSX");
    }

    // lo zip dei preset di fabbrica, incluso nel binario
    struct FactoryZip
    {
        juce::MemoryInputStream stream { CompassoPresetData::compasso_presets_zip,
                                         static_cast<size_t> (CompassoPresetData::compasso_presets_zipSize), false };
        juce::ZipFile zip { &stream, false };
    };

    // un id "user:" -> il file, solo se sta davvero dentro la cartella dei preset
    juce::File userFileFor (const juce::String& relative)
    {
        const auto root = GloboPresets::userRoot();
        const auto file = root.getChildFile (relative.replaceCharacter ('\\', '/'));
        return file.isAChildOf (root) ? file : juce::File();
    }
}

juce::File GloboPresets::userRoot()
{
    return juce::File::getSpecialLocation (juce::File::userDocumentsDirectory)
               .getChildFile ("Compasso")
               .getChildFile ("Presets");
}

juce::var GloboPresets::list()
{
    juce::Array<juce::var> items;

    FactoryZip f;
    for (int i = 0; i < f.zip.getNumEntries(); ++i)
        if (const auto* e = f.zip.getEntry (i); e != nullptr && isPresetPath (e->filename))
        {
            juce::String name, category;
            split (e->filename, "Factory", name, category);
            items.add (item (factoryPrefix + e->filename, name, category, true));
        }

    const auto root = userRoot();
    if (root.isDirectory())
        for (const auto& file : root.findChildFiles (juce::File::findFiles, true, "*.json"))
        {
            const auto relative = file.getRelativePathFrom (root).replaceCharacter ('\\', '/');
            if (! isPresetPath (relative))
                continue;
            juce::String name, category;
            split (relative, "User", name, category);
            items.add (item (userPrefix + relative, name, category, false));
        }

    return juce::var (items);
}

bool GloboPresets::read (const juce::String& id, juce::String& text, juce::String& name, juce::String& category)
{
    if (id.startsWith (factoryPrefix))
    {
        const auto path = id.substring (factoryPrefix.length());
        FactoryZip f;
        if (const auto* e = f.zip.getEntry (path))
            if (std::unique_ptr<juce::InputStream> in (f.zip.createStreamForEntry (*e)); in != nullptr)
            {
                text = in->readEntireStreamAsString();
                split (path, "Factory", name, category);
                return true;
            }
        return false;
    }

    if (id.startsWith (userPrefix))
    {
        const auto relative = id.substring (userPrefix.length());
        const auto file = userFileFor (relative);
        if (! file.existsAsFile())
            return false;
        text = file.loadFileAsString();
        split (relative, "User", name, category);
        return true;
    }

    return false;
}

void GloboPresets::describe (const juce::File& file, juce::String& id, juce::String& name, juce::String& category)
{
    const auto root = userRoot();
    if (file.isAChildOf (root))
    {
        const auto relative = file.getRelativePathFrom (root).replaceCharacter ('\\', '/');
        id = userPrefix + relative;
        split (relative, "User", name, category);
        return;
    }

    id = {};
    name = file.getFileNameWithoutExtension();
    category = {};
}
