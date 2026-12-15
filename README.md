# Smov2 / Globo

Panner 3D perifonico con paradigmi di movimento. Il motore audio è un patcher
RNBO, l'interfaccia è una pagina web, e da queste due cose si ottiene un
plugin VST3. Un device Max for Live costruito sulle stesse due cose esiste
come prova, ma non è ancora in questo progetto (vedi *Limiti noti*).

## Cosa c'è qui dentro

| cartella | cosa contiene | chi ci lavora |
|---|---|---|
| `max/` | il progetto Max (`max.maxproj`): patcher RNBO, gen, patcher di prova | chi lavora in Max |
| `ui/` | l'interfaccia: HTML, CSS, JavaScript | chi lavora sull'interfaccia |
| `export/` | il C++ che RNBO genera dal patcher | nessuno a mano: lo scrive Max |
| `plugin/` | la colla che tiene insieme motore e interfaccia in un VST3 | nessuno, in condizioni normali |

**`ui/` è l'unica copia dell'interfaccia.** La leggono sia il plugin sia Max,
dal patcher di lavoro `max/patchers/main_3.maxpat`: lì il jweb la carica con
un percorso costruito a partire da quello del patcher, quindi funziona
ovunque venga messo il progetto. Gli altri patcher della cartella sono
versioni precedenti e puntano ancora a percorsi vecchi.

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
  È il metodo indicato dalla documentazione di JUCE. La build automatica ne
  usa un altro (`nuget install` più l'opzione `JUCE_WEBVIEW2_PACKAGE_LOCATION`):
  se il primo non funziona, i passi esatti sono in `.github/workflows/build.yml`.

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

## Le impostazioni "global": sincronizzazione fra istanze

Nelle impostazioni, le schede Rig e Audio hanno in basso l'interruttore
**global / stray**. Global: quello che imposti vale per tutte le istanze del
plugin aperte su questo computer, anche quelle con la finestra chiusa e
quelle che aprirai dopo. Stray: quell'istanza fa per conto suo.

Le istanze si parlano con messaggi OSC sull'indirizzo locale del computer
(127.0.0.1): non serve una rete e niente esce dalla macchina. Ognuna ascolta
su una porta sua, la prima libera a partire dalla **porta base** (41840,
modificabile nella scheda Network), e si cercano fra loro in un intervallo
di 64 porte che comincia da quella: 64 è quindi anche il numero massimo di
istanze. Le istanze possono stare anche in programmi diversi.

Tre cose da sapere:

- Un gruppo parte solo quando lo **modifichi**. Aprire una finestra non
  impone niente a nessuno.
- Se due istanze hanno versioni diverse vince la modifica più recente.
- Cambiando la porta base in un'istanza, le altre la seguono da sole.

Dove sta il codice: il trasporto in `plugin/src/GloboSync.cpp`; cosa
viaggia in `ui/js/groups.js`, che è anche il posto dove si aggiunge un
gruppo nuovo (le istruzioni sono in testa al file). Il C++ non conosce né
i gruppi dell'interfaccia né i parametri: glieli porta il messaggio. L'unico
gruppo che conosce è il suo, `network`, con cui le istanze si passano il
cambio di porta.

## Se qualcosa non torna

- **Un controllo dell'interfaccia non fa niente.** Con ogni probabilità il
  nome che la pagina manda non esiste più nel patcher: succede dopo aver
  rinominato un parametro o un subpatcher in RNBO. Nella console della
  pagina compare `il motore non ha un parametro chiamato "..."`. La console
  c'è solo nelle build di Debug, dove JUCE abilita l'ispettore del browser
  (clic destro sull'interfaccia → *Inspect Element*):
  ```
  cmake -S plugin -B build -DCMAKE_BUILD_TYPE=Debug
  cmake --build build --config Debug --parallel
  ```
  Il plugin esce in `build/GloboPlugin_artefacts/Debug/VST3/`. Finito, torna
  a Release ripetendo i due comandi con `Release` al posto di `Debug`.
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
- Sincronizzazione: il valore di *Order* del pannello Audio arriva alle altre
  istanze come impostazione, ma l'ordine ambisonico effettivo di ciascuna
  resta legato al suo Spread finché non se ne apre la finestra.
- Un'istanza la cui finestra non è mai stata aperta, in una sessione dove
  nessuno ha ancora modificato l'impianto, ha l'impianto di default del
  patcher RNBO e non quello di default dell'interfaccia.
- Max for Live: il device di prova non è in questo progetto, ha una sua
  copia dell'interfaccia e non ha né il salvataggio dello stato né la
  sincronizzazione. In `max/` ci sono solo i patcher da cui è nato.
- Solo VST3.

## Licenze

L'export RNBO è soggetto alla licenza di Cycling '74 per il codice generato;
JUCE alla sua (AGPLv3 oppure commerciale); JetBrains Mono (`ui/fonts/`) è
sotto licenza OFL 1.1.
