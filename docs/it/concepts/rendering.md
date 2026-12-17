# Rendering, Spread e Decay

Il renderer trasforma la posizione del suono in segnali per gli altoparlanti.
Scegli l'algoritmo con il pulsante nella barra superiore (**VBAP** o
**AMBI**); per AMBI, il tipo di uscita si sceglie in
[Impostazioni: Audio](../interface/settings-audio.md).

## I tre algoritmi

| | **VBAP** | **AMBI**, Output **Decoder** | **AMBI**, Output **ambiX** |
|---|---|---|---|
| Cosa esce | un segnale per altoparlante | un segnale per altoparlante | 64 canali ambisonici |
| Come | distribuzione fra i 2 o 3 altoparlanti più vicini | Ambisonics di 7° ordine decodificato sul tuo impianto (AllRAD) | il segnale ambisonico stesso: ordine ACN, normalizzazione SN3D, fino al 7° ordine |
| Carattere | preciso, il suono sta sugli altoparlanti | più morbido e uniforme, meno legato ai singoli altoparlanti | dipende dal decoder che usi dopo |
| Quando | nella maggior parte dei casi con un impianto vero | impianti grandi o irregolari, movimenti uniformi | decoder esterni, binaurale, registrazione |

### VBAP

VBAP (*Vector Base Amplitude Panning*) colloca il suono fra gli altoparlanti
più vicini alla sua direzione, a potenza totale costante.

- Quando il suono è **sull'orizzonte** (meno di 5° sopra o sotto), il plugin
  distribuisce **fra due altoparlanti vicini dell'anello**, come in un
  classico impianto 2D.
- Più in alto usa **triangoli di tre altoparlanti** che coprono la cupola.
- Se in cima all'impianto non c'è nessun altoparlante, il suono puntato allo
  zenit si appoggia agli altoparlanti più alti invece di produrre guadagni a
  caso.

### Ambisonics con il decoder interno

Il suono è codificato in Ambisonics di 7° ordine e decodificato sul tuo
impianto con un decoder AllRAD calcolato dalle posizioni degli altoparlanti.
L'immagine è più morbida e il movimento più uniforme, soprattutto su impianti
con spaziature irregolari.

### Uscita ambiX

Le 64 uscite portano il segnale ambisonico al posto dei segnali per gli
altoparlanti: ordine dei canali ACN, normalizzazione SN3D (la convenzione
*ambiX*, usata per esempio dalla suite IEM). Serve per decodificare con un
altro plugin, ascoltare in binaurale, o registrare una scena e decodificarla
in seguito. Vedi [Uscita ambisonica per un decoder esterno](../workflows/ambisonic.md).

!!! warning "Uscita 64"
    In questa versione la 64ª uscita del plugin è sempre muta (un limite dello
    strumento con cui è costruito il motore, vedi
    [Problemi noti](../reference/known-issues.md)). In ambiX è l'ultimo canale
    del 7° ordine: fino al 6° ordine (49 canali) il segnale è completo.

## Spread: quanto è largo il suono

**Spread** è il cursore nella barra superiore. Non ha un numero: il suo valore
si legge dalla forma disegnata sul cerchio. Significa due cose diverse a
seconda dell'algoritmo, perché le due famiglie allargano un suono in modi
diversi.

**In VBAP** il suono si distribuisce su una calotta di direzioni attorno alla
sua posizione, da 0° (un punto) a **90°** di raggio a fondo corsa. Il livello
totale resta lo stesso: allargare redistribuisce l'energia su più
altoparlanti, non ne aggiunge. Sull'orizzonte l'allargamento avviene solo
lungo l'anello (vedi il caso 2D sopra), e la forma sul cerchio diventa un
arco.

**In AMBI** lo Spread abbassa l'**ordine ambisonico**: gli ordini bassi danno
un'immagine più larga e sfocata. A fondo corsa l'ordine è 0: resta solo la
componente omnidirezionale, e il suono non ha più direzione. L'ordine cambia
in modo continuo, passando per i valori intermedi, senza scalini.

- Con il **Decoder** interno l'ordine va da 7 a 0, e il livello è compensato:
  il volume resta uguale a qualunque Spread.
- Con l'uscita **ambiX** l'ordine va da **Max Order** (un'impostazione, da 1 a
  7) a 0, e il livello **non** è compensato: con un decoder esterno il volume
  cala man mano che l'ordine scende.

Lo Spread è ricordato separatamente per ogni tipo di movimento e per ogni
algoritmo.

<div class="grid" markdown>

![Spread 0](../assets/img/fp-point.png){ width="160" }
![VBAP, largo](../assets/img/fp-vbap-wide.png){ width="160" }
![VBAP sull'orizzonte](../assets/img/fp-vbap-equator.png){ width="160" }
![AMBI, ordine 7](../assets/img/fp-ambi-order7.png){ width="160" }
![AMBI, ordine basso](../assets/img/fp-ambi-order2.png){ width="160" }
![AMBI, ordine 0](../assets/img/fp-ambi-order0.png){ width="160" }

</div>

*Da sinistra a destra: Spread 0 (un pallino nero); VBAP con uno Spread ampio;
lo stesso sull'orizzonte, dove VBAP allarga solo lungo l'anello; AMBI
all'ordine 7, a un ordine basso, e all'ordine 0, dove tutta la sfera è tinta in
modo uniforme. Quando il pallino nero sparisce, un piccolo pallino grigio
segna la posizione esatta (ed è lì che si afferra il suono).*

## Decay: quanto resta il suono

**Decay** è il valore accanto allo Spread (riporta **5ms** di partenza, fino a
5 s). Quando il suono lascia una direzione, il Decay decide per quanto tempo
quella direzione continua a suonare.

**In VBAP e con il Decoder AMBI** il Decay è il **tempo di rilascio di ogni
altoparlante**: quando il suono prosegue, gli altoparlanti che lascia sfumano
nel tempo di Decay invece di spegnersi. Con pochi altoparlanti in una sala
asciutta, già un Decay breve trasforma lo "scatto" da un altoparlante
all'altro in un movimento morbido; valori lunghi lasciano una scia dietro il
suono. Il tempo opposto, quanto in fretta entra un altoparlante, è
**Speakers Attack** nelle impostazioni (5 ms di partenza). Il plugin tiene
sotto controllo il livello complessivo: la scia non rende il suono più forte.

**Con l'uscita ambiX** non ci sono altoparlanti da tenere accesi, quindi il
Decay agisce dentro il segnale ambisonico: le direzioni attraversate dal
suono restano nel segnale e sfumano nel tempo di Decay. Qualunque decoder a
valle riproduce la scia. Questo "decay armonico" è attivo da 20 ms in su;
sotto, l'uscita è la codifica semplice. Il canale omnidirezionale (W) resta
esattamente al livello della sorgente, quindi non va mai in clipping; in
cambio, quando il suono si muove veloce con un Decay lungo, il volume
decodificato cala di qualche dB (fino a una decina nei casi estremi), perché la stessa energia è distribuita su
molte direzioni. Torna appena il suono rallenta o si ferma.

![Scia del Decay](../assets/img/fp-trail.png){ width="200" align="right" }

Sul cerchio il Decay è disegnato come un alone che segue il suono e sfuma
nello stesso tempo, qualunque sia l'algoritmo.

## Sorgenti stereo

Il plugin ha un ingresso stereo. Il pulsante della **modalità stereo**
(angolo in alto a sinistra del cerchio) decide cosa fare dei due canali:

| Modalità | Cosa succede |
|---|---|
| **Single (mono sum)** | Sinistro e destro sono sommati e suonano in un punto solo. |
| **Stereo small** | Sinistro e destro sono due punti affiancati, distanti quanto la coppia più vicina di altoparlanti attivi dell'anello. La coppia ruota attorno al suo centro. |
| **Stereo large** | Lo stesso, con un'apertura ampia, circa 90° (il multiplo della spaziatura degli altoparlanti più vicino a 90°). |
| **Double mirrored** | Il canale destro è l'immagine speculare del sinistro rispetto all'asse davanti–dietro: quando il sinistro va a destra, il destro va a sinistra. Davanti e dietro i due si incontrano. |
| **Double opposite** | Il canale destro è sempre dalla parte opposta (a 180°). |

Nelle modalità stereo ogni canale suona a −3 dB, che è corretto per due
segnali diversi; se sinistro e destro sono identici si sommano e suonano 3 dB
più forte che in **Single**. Nelle modalità stereo un piccolo pallino grigio
segna il centro della coppia: è lì che la si afferra.

**Stereo Sphere Mode** (Impostazioni, Audio, Generali) riguarda solo **Double
mirrored** e **Double opposite**: se attivo, il canale destro va anche
all'*altezza* opposta (sotto l'orizzonte quando il sinistro è sopra). Usalo
solo con una sfera intera di altoparlanti; su una cupola lascialo spento.

![Stereo](../assets/img/fp-stereo.png){ width="200" }

## La mandata del sub

Indipendentemente dall'algoritmo, il plugin può mandare il suono a un'uscita
in più per un subwoofer: il livello **SUB** nella barra superiore e
l'impostazione **Sub Channel**. Due cose da sapere:

- la mandata è una **copia a banda intera** dell'ingresso (sinistro e destro
  sommati): il plugin non filtra le basse frequenze, va fatto dopo il plugin o
  nel subwoofer;
- viene **sommata** a quello che il renderer manda su quell'uscita: scegli
  un'uscita che non ha altoparlanti nell'impianto.

Con l'uscita **ambiX** il sub si chiude da solo, perché lì tutte le 64 uscite
sono canali ambisonici.

## Quale controllo agisce dove

| Controllo | VBAP | AMBI Decoder | AMBI ambiX |
|---|---|---|---|
| **Spread** | larghezza in gradi | ordine 7 → 0, compensato | ordine Max Order → 0, non compensato |
| **Decay** | rilascio degli altoparlanti | rilascio degli altoparlanti | decay armonico (≥ 20 ms) |
| **Speakers Attack** | sì | sì | no |
| **Max Order** | no | no | sì |
| Modalità stereo | sì | sì | sì |
| **SUB** / **Sub Channel** | sì | sì | chiuso |
