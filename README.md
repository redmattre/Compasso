# Compasso

Prodotto da Tempo Reale, sviluppato da Pierpaolo Ovarini.
Software libero sotto licenza GPLv3 (vedi [Licenza](#licenza)).

[![Compasso: walkthrough e introduzione (video su YouTube)](https://img.youtube.com/vi/fiL2qf8C_PU/maxresdefault.jpg)](https://www.youtube.com/watch?v=fiL2qf8C_PU)

*Video: visita guidata e introduzione a Compasso. Clicca l'immagine per guardarlo su YouTube.*

Panner 3D perifonico con paradigmi di movimento. Il motore audio è un patcher
RNBO, l'interfaccia è una pagina web, e da queste due cose si ottiene un
plugin VST3 per macOS e Windows, fino a 64 uscite. Nella DAW compare come
**Compasso**, produttore Tempo Reale.

- **Manuale d'uso** (in inglese): <https://redmattre.github.io/compasso/>
- **Scaricare il plugin**: <https://github.com/redmattre/compasso/releases/latest>
- **Segnalare un problema o proporre un'idea**:
  <https://github.com/redmattre/compasso/issues>

In futuro è prevista anche una versione **Max for Live**, costruita sullo
stesso motore e sulla stessa interfaccia.

## Cosa c'è qui dentro

| cartella | cosa contiene | chi ci lavora |
|---|---|---|
| `max/` | il progetto Max (`max.maxproj`): patcher RNBO, gen, patcher di prova | chi lavora in Max |
| `ui/` | l'interfaccia: HTML, CSS, JavaScript | chi lavora sull'interfaccia |
| `export/` | il C++ che RNBO genera dal patcher | nessuno a mano: lo scrive Max |
| `plugin/` | la colla che tiene insieme motore e interfaccia in un VST3 | nessuno, in condizioni normali |
| `presets/` | i preset di fabbrica, una sottocartella per categoria | chi prepara i preset |
| `docs/`, `mkdocs.yml`, `docs-tools/` | il manuale d'uso (sito su GitHub Pages) | chi scrive la documentazione |
| `.github/` | build e pubblicazione automatiche, modelli per le segnalazioni | nessuno, in condizioni normali |

I file e le classi del plugin (`plugin/src/Globo...`) e alcuni nomi interni
dell'interfaccia (`GloboHost`, gli eventi `globo...`) portano ancora il
prefisso del nome di lavoro del progetto: non si vedono da fuori e non
vanno cambiati.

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

A ogni push su `main` il plugin viene compilato da solo per Mac e per
Windows e pubblicato nella pagina **Releases** del repository
(<https://github.com/redmattre/compasso/releases/latest>): `Compasso-mac.zip`
e `Compasso-windows.zip`, con dentro `Compasso.vst3`.

La release prende il nome dal **numero di build scritto nell'interfaccia**:
`ui/index.html`, elemento `id="build-number"` (la finestra dei crediti).
Per pubblicare una versione nuova basta cambiare quel numero e fare push. Se
il numero non cambia la compilazione gira lo stesso, ma la release esistente
non viene toccata. Se uno dei due sistemi non compila, non si pubblica
niente.

Su Mac un plugin scaricato così viene bloccato finché non gli togli il
contrassegno di "scaricato da internet":

```
xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/Compasso.vst3
```

## Il manuale

Il manuale per chi usa il plugin (in inglese) è pubblicato su
GitHub Pages: <https://redmattre.github.io/compasso/>.

- Le pagine sono file Markdown in `docs/`, le immagini in `docs/assets/`.
  Il menu è in `mkdocs.yml`.
- **Il nome del prodotto** si cambia in un punto solo: `extra` in `mkdocs.yml`
  (`product`, e `plugin` per il nome nella DAW). Nelle pagine compaiono come
  `{{ product }}` e `{{ plugin }}`.
- Si pubblica da solo a ogni push su `main` che tocca il manuale
  (`.github/workflows/docs.yml`). La prima volta va attivato su GitHub:
  *Settings → Pages → Build and deployment → Source: GitHub Actions*.
- Per vederlo sul proprio computer mentre lo si modifica:

  ```
  pip install -r docs-tools/requirements.txt
  mkdocs serve
  ```

  poi <http://127.0.0.1:8000>. Un link o un'ancora rotti fermano la
  pubblicazione: `mkdocs build --strict` li trova prima.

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
`build/CompassoPlugin_artefacts/Release/VST3/Compasso.vst3` e va copiato in:

- Mac: `~/Library/Audio/Plug-Ins/VST3/`
- Windows: `C:\Program Files\Common Files\VST3\`

Su Mac, dopo la copia:

```
codesign --force --deep --sign - ~/Library/Audio/Plug-Ins/VST3/Compasso.vst3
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
cmake -S plugin -B build -DCOMPASSO_UI_DEV=ON
cmake --build build --config Release
```

Così il plugin carica la pagina da `http://localhost:3000`. Dalla cartella
`ui/`: `python3 -m http.server 3000`. Prima di dare il plugin a qualcuno
torna a `-DCOMPASSO_UI_DEV=OFF`.

## Come si parlano pagina e motore

Due sole funzioni, le stesse in Max e nel plugin:

- `window.max.outlet("renderer/spread", 12.5)`: la pagina scrive un
  parametro, chiamandolo col nome che ha in RNBO
- `window.max.bindInlet("viz", callback)`: la pagina riceve i messaggi che
  escono dal patcher

In Max le fornisce jweb. Nel plugin le ricrea `ui/js/host-bridge.js`.

## Automazione della DAW

- **Dal motore all'interfaccia.** Il plugin tiene d'occhio una sessantina di
  volte al secondo i parametri che l'interfaccia gli indica (`DAL_MOTORE` in
  `ui/js/max-bridge.js`) e le manda quelli cambiati senza passare dalla
  pagina: automazione, cursori generici dell'host, `setparam` nel patcher.
  L'interfaccia aggiorna il controllo senza rimandarlo. Alla riapertura
  della finestra, per quei parametri vale il valore del motore.
- **Dall'interfaccia alla DAW.** Mentre trascini un controllo l'interfaccia
  apre un "gesto", così la DAW in Touch/Latch scrive la curva intera.
  Lo stesso vale per le testine A e H, per registrare il movimento a mano.
- **Nascondere un parametro alla DAW.** Nel patcher RNBO:
  `param nome @meta hidden:true`. Resta nel motore e nel progetto, ma la DAW
  non lo vede. Oltre a questo, l'adattatore di RNBO conosce
  `@meta automate:false` (visibile ma non automatizzabile).

## Aggiungere un parametro

Un parametro nuovo ha due capi: il motore (RNBO) e l'interfaccia. Verso la
DAW si collega da solo; verso l'interfaccia serve una riga scritta a mano.
Il C++ non si tocca mai.

### 1. Nel patcher RNBO

Aggiungi l'oggetto `param`, con valore iniziale, minimo e massimo:

```
param jitter 0. @min 0. @max 1.
```

Poi riesporta in `export/` (vedi *Il lavoro di tutti i giorni*).

Da questo momento, senza fare altro:

- il plugin lo conosce, perché l'elenco dei parametri lo legge dall'export;
- la DAW lo vede come parametro automabile;
- il suo valore viene salvato nel progetto della DAW.

**Il nome completo.** Un parametro dentro un subpatcher prende davanti il
nome del subpatcher: `jitter` dentro `[p aleatorio]` si chiama
`aleatorio/jitter`. Vale anche per i `gen~` con un nome e per i subpatcher
annidati (`perimetro/lfo/lfoDepth`). Per non sbagliare, il nome esatto si
legge nell'export: cerca `"paramId"` in `export/description.json`.

### 2. Il controllo nell'interfaccia

Dipende da dove lo vuoi.

**In un pannello di paradigma** (`ui/js/modules.js`). Ogni paradigma ha la
sua funzione, `renderPerimetro`, `renderAleatorio`…, che elenca i controlli.
Si aggiunge una riga usando i mattoni già pronti:

```js
${sliderRow('a-jitter', 'Jitter', 0, 100, 0, '%', 'testo del tooltip')}
```

Gli argomenti sono: identificativo, etichetta, minimo, massimo, valore
iniziale, unità. L'identificativo lo scegli tu e deve essere unico nella
pagina; per convenzione comincia con l'iniziale del paradigma. Gli altri
mattoni sono `toggleRow` (scelta fra opzioni), `doubleSliderRow` (minimo e
massimo) ed `expSliderRow`.

**Nel pannello Audio delle impostazioni** (`ui/js/app.js`). Si aggiunge una
voce all'elenco `AUDIO_PARAMS`, nel gruppo giusto (`vbap`, `ambisonics`,
`generali`):

```js
{ type: 'slider', id: 'au-jitter', name: 'Jitter', min: 0, max: 100, step: 1, val: 0, unit: '%' },
```

I tipi sono `slider`, `numbox` (un numero da digitare) e `toggle`.

### 3. La riga che lo manda al motore

È l'unico collegamento fra i due capi, ed è **per nome**. Sta in
`ui/js/max-bridge.js`.

Per un controllo di un **pannello di paradigma**, dentro `pushAll`, nel
blocco di quel paradigma (`if (nome === 'aleatorio') { … }`):

```js
const jt = rng('a-jitter');
if (jt !== null) MaxBridge.send('aleatorio/jitter', jt / 100);   // % -> 0..1
```

Per una voce del **pannello Audio**, dentro `parametriAudio`:

```js
const jt = rng('au-jitter');
if (jt !== null) out['aleatorio/jitter'] = jt / 100;
```

`rng('id')` legge uno slider o un numero; `seg('id')` legge un toggle e
restituisce la chiave dell'opzione scelta. Tutti e due restituiscono `null`
se il controllo non esiste, per questo c'è il controllo `!== null`.

Il valore va mandato **nelle unità del parametro RNBO**, non fra 0 e 1: se
lo slider è in percentuale e il parametro va da 0 a 1, la conversione si fa
in questa riga, come nell'esempio.

Non serve nient'altro perché il valore viaggi: `pushAll` gira a ogni
fotogramma e manda solo ciò che è cambiato.

### 4. Cosa succede da solo, e cosa no

| dove hai messo il controllo | si salva e si riapre com'era | entra nei preset | si sincronizza fra le istanze |
|---|---|---|---|
| pannello di paradigma | sì | sì | no (è di ogni istanza) |
| pannello Audio | sì | no | sì, se la scheda Audio è su global |
| un controllo fatto a mano, con una variabile tua | **no**: va aggiunto alla sessione | no | no |

Per l'ultimo caso le istruzioni sono in testa a `ui/js/session.js`.

### 5. Controllare che funzioni

Ricompila, apri il plugin e muovi il controllo. Se non succede niente, quasi
sempre è il nome: quello scritto in `MaxBridge.send(...)` non corrisponde a
nessun `paramId` dell'export. In quel caso la pagina scrive nella console
`il motore non ha un parametro chiamato "..."` (per vedere la console, vedi
*Se qualcosa non torna*).

Lo stesso controllo funziona anche in Max, senza altre modifiche: lì la
riga `MaxBridge.send` arriva all'oggetto `rnbo~` attraverso il jweb.

## I preset

Due livelli, da non confondere:

- le **scene**: i 16 slot nella colonna a sinistra del cerchio, dentro
  un'istanza, con il morph (`ui/js/arcs.js`);
- i **preset**: file `.json` che contengono il banco intero delle 16 scene
  più la modalità stereo. Si scelgono dal nome al centro della barra
  superiore (`ui/js/presets.js`).

Un preset non contiene **mai** l'impianto, il subset scelto, le impostazioni
Audio, l'algoritmo né il moltiplicatore di velocità: caricarlo non cambia
la sala. Il formato (`"format": "compasso-preset"`, `version`) è descritto
in testa a `ui/js/presets.js`, e non contiene nomi di parametri RNBO: i
preset restano validi anche se il patcher cambia.

**Dove stanno.**

- **Di fabbrica:** la cartella `presets/` del progetto, una sottocartella
  per categoria (`presets/Rotations/Slow orbit.json`). Alla build viene
  impacchettata dentro il plugin, come l'interfaccia; per l'utente è di sola
  lettura. Per aggiungerne uno: *Save Preset…* nel plugin, poi si copia il
  file nella sottocartella giusta e si ricompila.
- **Dell'utente:** `Documenti/Compasso/Presets/<Categoria>/`, su Mac e su
  Windows. Ci scrive *Save Preset…*; una cartella nuova creata lì diventa
  una categoria nel menu.

**Chi fa cosa.** Come per il resto, il C++ si occupa solo dei file
(`plugin/src/GloboPresets.cpp`: elenco, lettura, cartella dell'utente;
`GloboEditor.cpp`: le finestre *Save* e *Load*). Il contenuto lo conosce solo
la pagina. In Max, o in un browser, senza il plugin restano Default e
Save/Load tramite download e scelta di un file.

La DAW vede un solo *program*, **Init**: lo stato iniziale di RNBO.

## Caricare e salvare l'impianto su file

Nella scheda Rig, in fondo all'elenco degli altoparlanti, ci sono **Save** e
**Load**.

### Load

Sostituisce tutto l'impianto con quello letto da un file. Il formato è il
JSON dei plugin IEM (quello che salva AllRADecoder): bastano la sezione
`LoudspeakerLayout` e, per ogni altoparlante, `Azimuth`, `Elevation`,
`Radius`, `Channel` e `IsImaginary`.

Cosa viene convertito:

- **Azimuth**: IEM lo misura in senso antiorario, l'interfaccia in senso
  orario. Il segno viene cambiato, quindi un altoparlante a sinistra resta a
  sinistra.
- **Channel**: decide l'ordine. La posizione nell'elenco è l'uscita audio
  (il primo esce dall'uscita 1), quindi gli altoparlanti vengono messi in
  ordine di canale e numerati da 1. Se nel file i canali hanno dei buchi, i
  buchi spariscono, e il messaggio accanto al bottone lo dice.
- **Radius**: è in metri, come la distanza nell'interfaccia, e passa così
  com'è (fino a 50 m, che è il massimo). Nei file di IEM `"Radius": 1`
  spesso vuol dire "non specificato": qui si legge comunque come un metro.
- **Altoparlanti immaginari**: vengono saltati. Servono al decoder di IEM;
  qui il renderer se li crea da solo.

Nomi e gruppi non sono nel formato IEM: con un file di IEM gli altoparlanti
caricati si chiamano `SPK01`, `SPK02`… e stanno tutti nel gruppo A (con un
file salvato da qui invece tornano, vedi sotto). `Gain` non viene letto. Se
la scheda Rig è su global, l'impianto caricato arriva a tutte le istanze.

### Save

Apre la finestra "Salva con nome" e scrive l'impianto che c'è in quel
momento, nello stesso formato che Load legge (azimuth di nuovo antiorario,
`Channel` = posto nell'elenco, `Radius` in metri). Il file si apre anche con
i plugin IEM.

In più ci sono tre cose che il formato IEM non prevede, per ritrovare
l'impianto identico quando lo ricarichi qui: `Name` e `Groups` su ogni
altoparlante, e i nomi dati ai subset nel blocco `Compasso` in fondo al file
(si leggono anche i file salvati con le versioni precedenti).
Sono campi aggiunti da noi: Load li rilegge se ci sono, e se mancano o sono
scritti male li ignora.

Chi apre la finestra di dialogo dipende da dove gira l'interfaccia:

- **nel plugin** la apre il plugin (`saveFileFromPage` in
  `plugin/src/GloboEditor.cpp`): dalla finestra web di un plugin un download
  non arriverebbe da nessuna parte
- **in Chrome o Edge** la apre il browser
- **negli altri browser** il file finisce nella cartella dei download, con
  il nome `compasso-layout.json`

Il codice è in `ui/js/rig.js` (`parseLayout`, `loadLayout`, `buildLayout`,
`saveLayout`).

## L'impronta: come si vedono spread e decay

Sul cerchio la sorgente non è un pallino ma un'**impronta**: la porzione di
sfera che il suono occupa.

- **Spread** è quanto è larga. In VBAP sono i gradi dello spread, gli stessi
  mandati al motore. In ambisonic lo spread è l'ordine: più basso l'ordine,
  più larga l'impronta, fino a tutta la sfera a ordine 0 (resta solo il
  canale omni, quindi nessuna direzione). La larghezza in ambisonic è una
  stima, non un dato del motore.
- **Decay** è quanto resta dopo che la sorgente è passata: un alone che si
  stringe e si spegne. Se la sorgente salta da un punto a un altro, l'alone
  vecchio muore dov'è; fra i due punti non viene disegnato niente.
- A spread 0 la sorgente è un pallino nero pieno, con dietro il suo alone.
  Salendo con lo spread il pallino svanisce e resta l'impronta.
- In stereo le impronte sono due, una per canale, e un pallino grigio più
  piccolo segna il punto da prendere e trascinare. In mono lo stesso pallino
  grigio compare man mano che quello nero svanisce.
- In VBAP, quando la sorgente è sull'equatore (meno di 5° di elevazione) il
  renderer lavora a due dimensioni e lo spread allarga il suono solo lungo
  l'anello: l'impronta diventa un arco sull'equatore invece di una calotta.
  La soglia è `VBAP_2D_GRADI` in `ui/js/max-bridge.js` e deve restare uguale
  a `e_thr` nel codebox del renderer. In ambisonic l'impronta è sempre una
  calotta.

Il disegno è lo stesso nella vista piatta e in quella 3D: la forma si
calcola una volta sola sulla sfera e ogni vista la proietta a modo suo.

Per cambiarne l'aspetto a mano si tocca solo il blocco `REGOLAZIONI` in cima
a `ui/js/footprint.js`:

| Voce | Cosa fa |
| --- | --- |
| `pallino` | `true` tiene il pallino nero pieno a qualunque spread (e in stereo aggiunge centro e laterali) |
| `manigliaRaggio`, `manigliaColore` | il pallino grigio che segna il punto da prendere (raggio 0 = niente) |
| `manigliaMono` | `false` toglie la maniglia in mono, dove compare quando il pallino nero svanisce |
| `solidoFinoA` | fino a che spread (in %) si vede il pallino pieno: a 0 è nero, poi svanisce e resta l'impronta |
| `opacita` | quanto è scura ogni fascia, dall'esterna all'interna, per un'impronta larga |
| `centroStretto` | quanto è scuro il centro quando l'impronta è al minimo |
| `pallinoMinimo` | sotto questa grandezza l'impronta non scende mai |
| `curva` | quanto in fretta si spegne l'alone a parità di decay |

Dove sono le sorgenti e quanto sono larghe lo decide `mostraViz` in
`ui/js/max-bridge.js`; `footprint.js` disegna e basta.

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
  Il plugin esce in `build/CompassoPlugin_artefacts/Debug/VST3/`. Finito, torna
  a Release ripetendo i due comandi con `Release` al posto di `Debug`.
- **CMake dice che non trova l'export.** `export/` deve contenere
  `description.json` e la sottocartella `rnbo/`.
- **CMake dice che trova due file .cpp.** Hai esportato due volte con nomi
  diversi: cancella quello vecchio.
- **Un effetto grafico funziona nel browser e non nel plugin.** Su Mac la finestra del plugin usa il motore di Safari, non
  quello di Chrome: va provato lì.

## Limiti noti

- Il morph fra preset gira nella pagina: a finestra chiusa non avanza.
- La DAW vede come automatizzabili anche i parametri che non dovrebbe (casse,
  subset, stati interni), finché nel patcher non hanno `@meta hidden:true`.
- Algoritmo, modalità stereo e zone si possono automatizzare, ma per ora
  l'interfaccia non segue la loro automazione.
- *Max Order* vale solo in uscita ambiX: lì lo Spread porta l'ordine da Max
  Order a 0. Col decoder interno il tetto è sempre il settimo ordine.
- Sincronizzazione: *Max Order* del pannello Audio arriva alle altre istanze
  come impostazione, ma l'ordine ambisonico effettivo di ciascuna dipende
  anche dal suo Spread, e viene ricalcolato solo quando se ne apre la
  finestra.
- **Uscita 64 muta.** In RNBO 1.3.5 un gen~ fa uscire solo le prime 63 uscite
  di segnale; il renderer ne ha 64, e la sessantaquattresima resta a zero
  (verificato con tre costanti su `out63`, `out64`, `out65`: esce solo la
  63). Quindi una cassa sull'uscita 64 non suona, e in uscita ambiX manca
  l'ultimo canale del settimo ordine. Fino al sesto ordine (49 canali)
  l'uscita ambiX è completa: con *Max Order* a 6 il difetto non si incontra.
  Il codice è lasciato com'è, in attesa che Cycling '74 lo corregga.
- In uscita ambiX lo Spread fa scendere l'ordine senza compensare il
  livello: con un decoder esterno il volume cala agli ordini bassi. Con il
  decoder interno resta costante.
- Un'istanza la cui finestra non è mai stata aperta, in una sessione dove
  nessuno ha ancora modificato l'impianto, ha l'impianto di default del
  patcher RNBO e non quello di default dell'interfaccia.
- Solo VST3. La versione Max for Live è prevista più avanti.

## Licenza

Copyright © 2026 Pierpaolo Ovarini. Compasso è software libero, distribuito
sotto la **GNU General Public License versione 3** (testo completo nel file
[`LICENSE`](LICENSE)). La licenza copre il lavoro originale di questo
repository: patcher e codice gen~ (`max/`), interfaccia (`ui/`), codice del
plugin (`plugin/`), manuale (`docs/`) e script di build.

Componenti di terzi, ciascuno con la sua licenza (elenco completo nel file
[`NOTICE`](NOTICE)):

- **Codice generato da RNBO** (`export/main.cpp` e i `.json`): copyright
  Cycling '74, che lo offre con la sua licenza oppure con la GPLv3; qui è
  usato sotto **GPLv3**.
- **Motore RNBO** (`export/rnbo/`): Cycling '74, licenza MIT.
- **JUCE**, scaricato durante la build e compilato nel plugin: usato sotto
  **AGPLv3**. La GPLv3 (sezione 13) permette di combinarlo con codice GPLv3;
  la parte di JUCE resta sotto AGPLv3. Una versione chiusa del plugin
  richiederebbe una licenza JUCE.
- **SDK VST 3** (dentro JUCE): Steinberg, licenza MIT dalla versione 3.8.
- **JetBrains Mono** (`ui/fonts/`): SIL Open Font License 1.1.
- Il **nome e il logo di Tempo Reale** (`ui/media/`) appartengono a Tempo
  Reale e non sono coperti dalla GPL.
