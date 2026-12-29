#pragma once

#include <juce_core/juce_core.h>

/*  I file dei preset. Solo file: cosa c'e' dentro lo sa la pagina
    (ui/js/presets.js), qui un preset e' un testo con un nome e una cartella.

    Due posti:
      - di fabbrica: la cartella `presets/` del progetto, impacchettata in uno
        zip dentro il plugin (lo prepara CMake). Sola lettura.
      - dell'utente: Documenti/Compasso/Presets. Qui scrive "Save Preset…".
    In tutti e due la CATEGORIA e' il nome della cartella di primo livello
    (Rotations/Slow orbit.json -> categoria "Rotations"); un file messo
    direttamente nella radice ha categoria "User" (o "Factory").

    Un preset si indica alla pagina con un id:
      "factory:Rotations/Slow orbit.json"   dentro lo zip
      "user:Rotations/Slow orbit.json"      relativo a Documenti/Compasso/Presets
    Gli id "user:" non possono uscire dalla cartella dei preset.          */
namespace GloboPresets
{
    /** Documenti/Compasso/Presets (non viene creata qui). */
    juce::File userRoot();

    /** Tutti i preset, di fabbrica e dell'utente: [{ id, name, category, factory }]. */
    juce::var list();

    /** Legge un preset dato il suo id. */
    bool read (const juce::String& id, juce::String& text, juce::String& name, juce::String& category);

    /** Nome, categoria e id (vuoto se il file sta fuori dalla cartella dei
        preset) di un file scelto con una finestra di dialogo. */
    void describe (const juce::File& file, juce::String& id, juce::String& name, juce::String& category);
}
