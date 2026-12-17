# Impostazioni: Audio

La scheda **Audio** raccoglie le impostazioni audio meno frequenti. L'elenco a
sinistra ha tre pagine: **VBAP**, **AMBI** e **Generali**. Scegliere una pagina
mostra solo le sue impostazioni: **non** cambia l'algoritmo in uso, che si
sceglie nella barra superiore.

Tutti i valori di questa scheda si salvano con il progetto, sono uguali per
tutti i preset, e sono condivisi fra le istanze quando la scheda è su
**global** (vedi [Impostazioni: Network](settings-network.md)).

## VBAP

### Speakers Attack

Quanto in fretta entra un altoparlante quando arriva il suono, in
millisecondi (da 0.05 a 10 000, partenza **5**). È il tempo che un
altoparlante impiega per passare dal silenzio al livello pieno. Valori brevi
danno un attacco pulito, senza click; valori lunghi fanno entrare gli
altoparlanti in dissolvenza mentre il suono si muove. Il suo opposto, quanto
in fretta sfuma un altoparlante, è il **Decay** nella barra superiore.

Nonostante stia sotto VBAP, vale per **entrambi** gli algoritmi ad
altoparlanti: VBAP e AMBI con il decoder interno. Non ha effetto con l'uscita
ambiX.

## AMBI

### Max Order

L'ordine ambisonico più alto, da 1 a 7 (partenza **7**), usato **con l'uscita
ambiX**: lì lo **Spread** porta l'ordine in modo continuo da Max Order (a 0) a
0 (a fondo corsa). Impostalo all'ordine del decoder o del bus che viene dopo il
plugin. Con il decoder interno non ha effetto: l'ordine parte sempre da 7.

### Output

- **Decoder** (partenza): Ambisonics decodificato dal plugin sul tuo impianto.
  Le uscite sono segnali per gli altoparlanti.
- **ambiX**: le uscite portano il segnale ambisonico (ordine ACN,
  normalizzazione SN3D): (ordine + 1)² canali, 64 al 7° ordine. Il sub è chiuso
  e i suoi controlli diventano grigi.

Vedi [Uscita ambisonica per un decoder esterno](../workflows/ambisonic.md).

Le tre righe di testo sotto questi controlli riassumono gli stessi punti.

## Generali

### Jump Threshold

Quando la posizione cambia di più di questo angolo da un istante al
successivo, il plugin lo considera un **salto** e fa un
[travaso](../concepts/how-it-works.md#i-salti-e-le-due-voci) (dissolvenza fra
le due voci) invece di spostare il suono attraverso lo spazio. Da 0 a 360°,
partenza **30°**.

I movimenti continui non la raggiungono mai, per quanto veloci. Conta per i
movimenti a mano e per il salto di Perimetro attraverso i vuoti. Con
Aleatorio ogni nuovo punto casuale è comunque un travaso, qualunque sia la
soglia. A 360° niente è mai un salto.

### Interpolation Time

Quanto dura un travaso, in millisecondi (da 0 a 10 000, partenza **100**): il
tempo che la voce che entra impiega a comparire. Si usa per i salti fatti a
mano. I tipi di movimento lo impostano da soli mentre suonano: Perimetro usa il
tempo che la rotazione impiega ad attraversare il vuoto, Aleatorio usa il suo
parametro **Smooth**.

### Preset Interpolation Time

Non ancora collegato: i morph fra preset durano sempre 800 ms.

### Interpolation Factor

Rende la dissolvenza in uscita della voce che se ne va più lunga di quella in
entrata della nuova: tempo di uscita = **Interpolation Time × fattore**. Da 1 a
4, partenza **1.00x** (simmetrica). Sopra 1 la vecchia posizione resta come un
fantasma mentre la nuova compare.

!!! note
    In questa versione contano solo i valori interi (1, 2, 3, 4): per esempio
    1.5 si comporta come 1.

### Sub Channel

L'uscita che porta la mandata del sub, da 0 a 64 (partenza **0** = spento). La
mandata viene sommata a quello che il renderer manda su quell'uscita, quindi
scegli un'uscita senza altoparlanti. Il suo livello è **SUB** nella barra
superiore. Grigio con l'uscita ambiX.

### Stereo Sphere Mode

**Off** / **On** (partenza Off). Solo per le modalità stereo **Double
mirrored** e **Double opposite**: se attivo, il canale destro va anche
all'altezza opposta. Tienilo spento su una cupola o una semisfera, altrimenti
il canale destro finisce sotto il pavimento. Vedi
[Sorgenti stereo](../concepts/rendering.md#sorgenti-stereo).

## global / stray

In fondo alla scheda: **global** tiene tutte queste impostazioni identiche in
ogni istanza su questo computer; **stray** rende questa istanza indipendente.
Partenza **global**.
