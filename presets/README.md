# Preset di fabbrica

I preset che escono con il plugin. Ogni **sottocartella è una categoria**
(il nome che compare nel menu dei preset), ogni file `.json` un preset:

```
presets/
  Rotations/
    Slow orbit.json
  Pointillistic/
    Speaker dots.json
```

Alla build la cartella intera viene impacchettata dentro il plugin
(`plugin/CMakeLists.txt`): aggiungere un preset o una categoria non
richiede di toccare altro. Per l'utente sono di sola lettura.

Per crearne uno: nel plugin *Save Preset…* (finisce in
Documenti/Compasso/Presets), poi copiare il file nella cartella giusta qui e
ricompilare. Il formato è descritto in testa a `ui/js/presets.js`.

Questo README deve restare: senza almeno un file la build si ferma.
