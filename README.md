# Smov2 / Globo

Panner 3D perifonico con paradigmi di movimento. Il motore audio è un patcher
RNBO, l'interfaccia è una pagina web, e da queste due cose si ottengono un
plugin VST3 e un device Max for Live.

## Cosa c'è qui dentro

| cartella | cosa contiene | chi ci lavora |
|---|---|---|
| `max/` | il progetto Max: patcher RNBO, gen, patcher di prova, device | chi lavora in Max |
| `ui/` | l'interfaccia: HTML, CSS, JavaScript | chi lavora sull'interfaccia |
| `export/` | il C++ che RNBO genera dal patcher | nessuno a mano: lo scrive Max |
| `plugin/` | la colla che tiene insieme motore e interfaccia in un VST3 | nessuno, in condizioni normali |

**`ui/` è l'unica copia dell'interfaccia.** La leggono sia Max sia il plugin.

Il C++ in `plugin/` non nomina nessun parametro: l'elenco lo legge
dall'export quando il plugin parte. Aggiungere, togliere o rinominare un
parametro in RNBO, o cambiare l'interfaccia, non richiede di aprire un file
C++. Si riesporta e si ricompila.

## Il plugin già compilato

A ogni modifica caricata su GitHub il plugin viene compilato da solo per Mac
e per Windows. Si scarica dalla scheda **Actions** del repository: si apre
l'ultima esecuzione e in fondo, alla voce *Artifacts*, c'è uno zip per
sistema.

Su Mac un plugin scaricato così viene bloccato finché non gli togli il
contrassegno di "scaricato da internet":

```
xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/Globo.vst3
```

## Compilare sul proprio computer

### Cosa serve, una volta sola

**Mac**
- Xcode Command Line Tools: `xcode-select --install`
- CMake 3.22 o successivo: `brew install cmake`

**Windows**
- Visual Studio 2022 (o i Build Tools) con "Sviluppo di applicazioni desktop con C++"
- CMake 3.22 o successivo, e Git
- il pacchetto WebView2, da PowerShell:
  ```
  Register-PackageSource -provider NuGet -name nugetRepository -location https://www.nuget.org/api/v2
  Install-Package Microsoft.Web.WebView2 -Scope CurrentUser -Source nugetRepository
  ```

JUCE non va installato: lo scarica CMake da solo alla prima configurazione
(serve la rete, e qualche minuto).

### I comandi

Da un terminale, nella cartella principale del progetto:

```
cmake -S plugin -B build
cmake --build build --config Release --parallel
```

La prima riga serve solo la prima volta. Il plugin esce in
`build/GloboPlugin_artefacts/Release/VST3/Globo.vst3` e va copiato in:

- Mac: `~/Library/Audio/Plug-Ins/VST3/`
- Windows: `C:\Program Files\Common Files\VST3\`

Su Mac, dopo la copia:

```
codesign --force --deep --sign - ~/Library/Audio/Plug-Ins/VST3/Globo.vst3
```

Poi in REAPER: *Preferences → Plug-ins → VST → Re-scan*.

La prima compilazione è lenta: compila JUCE e il sorgente RNBO, che è un
file solo molto grande. Le successive ricompilano solo ciò che è cambiato.

## Il lavoro di tutti i giorni

**Ho cambiato l'interfaccia.** Niente da esportare: ricompila.

**Ho cambiato il patcher RNBO.** In Max, dal patcher RNBO: *Export → C++
Source Code Export*, dentro la cartella `export/` di questo progetto, sempre
con lo stesso nome. Poi ricompila.

Se cambi il nome dell'export, cancella prima il vecchio file `.cpp` da
`export/`: ce ne deve essere uno solo.

**Voglio modificare l'interfaccia senza ricompilare ogni volta.**

```
cmake -S plugin -B build -DGLOBO_UI_DEV=ON
cmake --build build --config Release
```

Così il plugin carica la pagina da `http://localhost:3000`. Dalla cartella
`ui/`: `python3 -m http.server 3000`. Prima di dare il plugin a qualcuno
torna a `-DGLOBO_UI_DEV=OFF`.

## Come si parlano pagina e motore

Due sole funzioni, le stesse in Max e nel plugin:

- `window.max.outlet("renderer/spread", 12.5)`: la pagina scrive un
  parametro, chiamandolo col nome che ha in RNBO
- `window.max.bindInlet("viz", callback)`: la pagina riceve i messaggi che
  escono dal patcher

In Max le fornisce jweb. Nel plugin le ricrea `ui/js/host-bridge.js`.

## Chiudere e riaprire la finestra del plugin

La finestra di un plugin viene distrutta quando la chiudi e ricostruita
quando la riapri. Perché si riapra com'era, lo stato dell'interfaccia non
vive nella pagina ma nel plugin, che lo scrive anche nel progetto della DAW:

- `ui/js/session.js` raccoglie lo stato (zone, preset, impianto, paradigma,
  pannelli) e lo riconsegna al plugin ogni volta che cambia
- alla riapertura il plugin lo restituisce alla pagina, insieme ai valori
  che il motore ha in quel momento

**Se aggiungi all'interfaccia qualcosa che deve sopravvivere alla chiusura**
e lo tieni in una variabile tua, va aggiunto alla sessione: le istruzioni
sono in testa a `ui/js/session.js`. Il C++ non va toccato.

## Se qualcosa non torna

- **Un controllo dell'interfaccia non fa niente.** Con ogni probabilità il
  nome che la pagina manda non esiste più nel patcher: succede dopo aver
  rinominato un parametro o un subpatcher in RNBO. Nella console della
  pagina compare `il motore non ha un parametro chiamato "..."`. Per vedere
  la console usa la modalità di sviluppo qui sopra.
- **CMake dice che non trova l'export.** `export/` deve contenere
  `description.json` e la sottocartella `rnbo/`.
- **CMake dice che trova due file .cpp.** Hai esportato due volte con nomi
  diversi: cancella quello vecchio.
- **Il blur non si vede, o un effetto grafico funziona nel browser e non nel
  plugin.** Su Mac la finestra del plugin usa il motore di Safari, non
  quello di Chrome: va provato lì.

## Limiti noti

- Lo stato dell'interfaccia ha la precedenza sui parametri: se l'automazione
  della DAW cambia un parametro a finestra chiusa, riaprendola l'interfaccia
  lo riporta al valore che ricordava.
- Il morph fra preset gira nella pagina: a finestra chiusa non avanza.
- La DAW vede tutti i parametri RNBO come automabili, casse e subset compresi.
- Nessuna sincronizzazione fra istanze.
- Solo VST3.

## Licenze

L'export RNBO è soggetto alla licenza di Cycling '74 per il codice generato;
JUCE alla sua (AGPLv3 oppure commerciale); JetBrains Mono (`ui/fonts/`) è
sotto licenza OFL 1.1.
