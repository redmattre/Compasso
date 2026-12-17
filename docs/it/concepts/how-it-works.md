# Come funziona

Questa pagina spiega le poche idee su cui è costruito tutto il plugin. Una
volta chiare, ogni controllo trova da solo il suo posto.

![Flusso del segnale e del controllo](../assets/img/signal-flow-it.svg)

## L'oggetto sonoro

Il plugin muove **un oggetto sonoro**: l'audio della traccia (il suo ingresso
stereo). La sua posizione è una direzione su una sfera attorno
all'ascoltatore:

- **azimut**: 0° è davanti, i valori crescono in **senso orario** (90° =
  destra, 180° = dietro, 270° o −90° = sinistra);
- **elevazione**: 0° è l'orizzonte, 90° è lo zenit, i valori negativi sono
  sotto l'orizzonte.

La distanza non fa parte del movimento: il suono sta sempre sulla superficie
della sfera, e gli altoparlanti lo riproducono da lì.

## Il movimento: chi decide dove va il suono

In ogni istante la posizione arriva da una di due parti.

**Un tipo di movimento** (nel codice si chiamano *paradigmi*), scelto nella
barra superiore e avviato con **Play**:

| Movimento | Cosa fa |
|---|---|
| **Perimetro** | Una rotazione continua a velocità costante attorno al cerchio. Può essere inclinata, e la sua altezza può essere animata da un LFO. |
| **Aleatorio** | Salti casuali da un punto all'altro, con un tempo di attesa casuale fra un salto e il successivo. Ogni zona può avere la sua probabilità. |

**Le testine**, quando il trasporto è fermo. Sono due, **A** (azimut) e **H**
(altezza): le muovi trascinando il suono sul cerchio o con i loro due
cursori. Mentre un movimento suona, le testine lo seguono; quando lo fermi
ripartono dall'ultima posizione e puoi proseguire a mano da lì (in alcuni casi
il suono può saltare in quel momento, vedi [Problemi noti](../reference/known-issues.md)).

## Le zone: dove il suono può andare

Il movimento non avviene mai sull'intera sfera, ma dentro delle **zone**. Una
zona è uno spicchio di sfera: un intervallo di azimut (da un bordo sinistro a
un bordo destro) e una fascia di altezze (da un'elevazione minima a una
massima). Ce ne sono fino a 8, ciascuna con il suo colore.

I tipi di movimento non "conoscono" le direzioni: producono una posizione da
0 a 1 lungo le zone, e sono le zone a trasformarla in una direzione vera. Per
questo la stessa rotazione diventa un cerchio intero con una zona, due archi
brevi con due zone, o una salita verso lo zenit con una zona alta e stretta.
Dettagli: [Zone e testine](zones.md).

## I salti e le due voci

Quando il suono deve **saltare**, per esempio attraverso un vuoto fra due zone
o verso un nuovo punto casuale, un taglio istantaneo farebbe un click. Per
questo il plugin fa sempre suonare **due voci**, A e B. Quando c'è un salto:

1. la voce che suonava si ferma dov'era;
2. l'altra voce compare nella nuova posizione;
3. le due si **dissolvono** l'una nell'altra: una sfuma mentre l'altra entra.

Questo scambio si chiama **travaso**. Sul cerchio lo vedi come un pallino che
si rimpicciolisce mentre un altro cresce. Quanto dura dipende dal movimento
(Perimetro usa il tempo che la rotazione impiegherebbe ad attraversare il
vuoto, Aleatorio il suo parametro **Smooth**) e, per i movimenti a mano,
dall'impostazione **Interpolation Time**. Che cosa conta come salto lo decide
**Jump Threshold**: i salti più piccoli sono istantanei. Entrambe sono in [Impostazioni: Audio](../interface/settings-audio.md).

## Il rendering: da una direzione agli altoparlanti

Il **renderer** trasforma la posizione delle due voci in segnali sulle 64
uscite. Scegli come nella barra superiore:

- **VBAP**: il suono è distribuito fra i due o tre altoparlanti più vicini
  alla sua direzione. Preciso e diretto.
- **AMBI** con il **Decoder** interno: il suono è codificato in Ambisonics di
  7° ordine e decodificato sul tuo impianto. Più morbido e uniforme.
- **AMBI** con uscita **ambiX**: le 64 uscite portano il segnale ambisonico
  stesso, da decodificare altrove (un altro plugin, un decoder binaurale, una
  registrazione).

Due controlli generali danno forma al risultato in ogni algoritmo:
**Spread**, quanto è largo il suono, e **Decay**, quanto resta dove è
passato. Vedi [Rendering, Spread e Decay](rendering.md).

## L'impianto e i suoi subset

Il renderer deve sapere dove sono gli altoparlanti: è l'**impianto** (rig),
che si modifica in [Impostazioni: Rig](../interface/settings-rig.md). Ogni
altoparlante può appartenere a uno o più **subset** (da A a P). Nella barra
superiore scegli su quale subset suona questa istanza: per esempio solo
l'anello basso, o solo la cupola, senza toccare l'impianto.

## Cosa si salva

Tutto quello che imposti (impianto, zone, movimento, preset, impostazioni) è
conservato nel plugin e salvato con il progetto della DAW. Chiudere e
riaprire la finestra del plugin non fa perdere niente. Più istanze nello
stesso progetto possono condividere l'impianto e le impostazioni audio: vedi
[Impostazioni: Network](../interface/settings-network.md).
