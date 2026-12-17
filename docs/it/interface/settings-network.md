# Impostazioni: Network

Più istanze del plugin nello stesso progetto (o in programmi diversi sullo
stesso computer) possono tenere identiche alcune impostazioni. La scheda
**Network** controlla come si parlano; l'interruttore **global / stray** in
fondo alle schede Rig e Audio decide che cosa si condivide.

## Cosa si può condividere

| Gruppo | Interruttore | Cosa viaggia |
|---|---|---|
| **Rig** | in fondo alla scheda Rig | gli altoparlanti (posizioni, nomi, subset) e i nomi dei subset |
| **Audio** | in fondo alla scheda Audio | tutte le impostazioni della scheda Audio |

**global** vuol dire: questo gruppo è uguale in tutte le istanze su global.
**stray** vuol dire: questa istanza tiene il suo. Di partenza sono entrambi
**global**.

Non si condividono: il subset scelto nella barra superiore, il movimento, le
zone e i preset, lo Spread, il Decay, il livello SUB, l'algoritmo e la
modalità stereo. Ogni istanza tiene la sua scena.

Come si comporta:

- una modifica viene passata alle altre **solo quando la fai**: aprire la
  finestra di un plugin non impone mai le sue impostazioni alle altre;
- se due istanze cambiano lo stesso gruppo, vince la modifica **più recente**;
- le istanze ricevono le impostazioni condivise anche a finestra chiusa;
- un'istanza appena aggiunta prende le impostazioni condivise correnti entro
  circa un secondo;
- riportare una scheda da **stray** a **global** non manda le impostazioni di
  questa istanza: adotta quelle che hanno già le altre.

!!! note "L'Output della scheda AMBI"
    Per **Output** (Decoder / ambiX) le istanze non copiano un valore, copiano
    l'*intenzione*: un'istanza che è in VBAP resta in VBAP; una che è in AMBI
    passa alla stessa uscita.

## La scheda Network

**Instance Sync** — **On** (partenza) / **Off**. Off scollega questa istanza:
non manda e non riceve.

**Base Port** — la prima porta di rete usata, partenza **41840**. Le istanze
si parlano dentro il computer stesso (indirizzo 127.0.0.1): niente esce in
rete e non serve nessuna connessione. Ogni istanza usa la prima porta libera
a partire dalla porta base, in un intervallo di 64 porte, quindi possono
partecipare fino a **64 istanze**. Cambiala solo se un altro programma usa già
quelle porte; le altre istanze la seguono da sole.

La **riga di stato** sotto dice che cosa sta facendo l'istanza, per esempio
*In ascolto sulla porta 41841 · 2 altre istanze*.

La sincronizzazione funziona solo dentro il plugin. Entrambe le impostazioni
si salvano con il progetto, separatamente per ogni istanza.
