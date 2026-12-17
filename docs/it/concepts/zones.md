# Zone e testine

## Cos'è una zona

Una zona è la parte della sfera in cui il suono può stare. Ha:

- un **intervallo di azimut**, da un bordo sinistro a un bordo destro, letto
  in senso orario. Può attraversare il davanti (per esempio da 300° a 40°) e
  può essere larga quanto l'intero cerchio;
- una **fascia di altezza**, da un'elevazione minima a una massima. In
  modalità **semisfera** la fascia va da 0° (orizzonte) a 90° (zenit); in
  modalità **sfera** può scendere anche sotto l'orizzonte, fino a −90°.

Ci sono **8 posti per le zone**, ciascuno con un colore fisso (rosso, viola,
blu, verde acqua, verde, verde chiaro, giallo, arancio). Una zona è accesa o
spenta. All'avvio è accesa la zona 1, che copre tutto il cerchio da 0° a 90°.

![Tre zone viste dall'alto e nella vista 3D](../assets/img/circle-zones-2d.png){ width="300" }
![Tre zone viste dall'alto e nella vista 3D](../assets/img/circle-zones-3d.png){ width="300" }

*Tre zone: la rossa copre il davanti dall'orizzonte allo zenit, la blu un'area
laterale vicina all'orizzonte (0–40°), la viola un'area che parte in alto
(30–90°). A sinistra la vista dall'alto, a destra la vista 3D. Le forme grigie
sono gli altoparlanti.*

Due zone possono avere gli stessi azimut se le loro fasce di altezza non si
sovrappongono: è così che si **impilano** le zone, per esempio un anello basso
e un anello alto. Due zone non possono mai sovrapporsi sia in azimut sia in
altezza; l'interfaccia blocca ogni modifica che le farebbe sovrapporre.

## Come il movimento attraversa le zone

I tipi di movimento producono una posizione lungo le zone, non una direzione.
Le zone vengono lette **una dopo l'altra**, come se fossero messe in fila, e
ciascuna occupa una parte del percorso proporzionale alla sua larghezza. **I
vuoti fra le zone non fanno parte del percorso**: il suono li salta. Un salto
più ampio della **Jump Threshold** (30° di partenza) diventa un
[travaso](how-it-works.md#i-salti-e-le-due-voci); uno più piccolo è
istantaneo.

- Con **Aleatorio** può uscire qualunque punto delle zone accese. Di partenza
  ogni zona ha la stessa probabilità di essere scelta, qualunque sia la sua
  larghezza; i **Zone Weights** cambiano questo comportamento (vedi
  [Pannello del movimento](../interface/movement-panel.md#aleatorio)).
- Con **Perimetro** il suono gira a velocità costante sull'**intero
  cerchio**. Quando arriva a un vuoto salta subito all'inizio della zona
  successiva e lì aspetta che la rotazione lo raggiunga: un giro dura sempre il
  tempo impostato, vuoti compresi.

L'altezza funziona allo stesso modo in ogni zona: l'altezza del suono è una
**frazione della fascia della zona in cui si trova**. 0 vuol dire il fondo
della fascia, 1 la cima. La stessa altezza dà quindi elevazioni diverse in
zone con fasce diverse: nell'esempio sopra, un'altezza di 0.5 vale 20° nella
zona blu e 60° in quella viola.

## Le testine

Quando nessun movimento suona, posizioni il suono a mano con due **testine**:

- **A**, il cursore orizzontale sotto il cerchio, sposta il suono **lungo le
  zone**, dall'inizio della prima alla fine dell'ultima (i vuoti vengono
  saltati, come sopra). Il motore concatena le zone **nell'ordine del loro
  numero** (zona 1, poi 2…): tieni i numeri in senso orario, vedi
  [Problemi noti](../reference/known-issues.md);
- **H**, il cursore verticale accanto al cerchio, imposta l'**altezza dentro
  la fascia** della zona corrente (in basso = 0, in alto = 1). Le etichette
  0°/90° ricordano solo i due estremi; l'elevazione vera dipende dalla zona.

Trascinare il suono sul cerchio muove le due testine insieme.

Quando un movimento suona, le testine lo seguono e **il movimento ha la
precedenza**: trascinare il pallino non sposta il suono finché non fermi il
trasporto (vedi [Problemi noti](../reference/known-issues.md)).

## Zone e altoparlanti

Le zone descrivono direzioni, non altoparlanti: le stesse zone funzionano su
qualunque impianto. Due cose le collegano agli altoparlanti:

- **Lock on Speaker** (Aleatorio) porta ogni punto casuale sull'altoparlante
  più vicino che si trova dentro la zona corrente;
- il **subset** scelto nella barra superiore decide quali altoparlanti
  suonano, e quindi come suona davvero una zona. In generale una zona sopra
  un'area senza altoparlanti attivi è riprodotta da quelli più vicini, ma **in
  VBAP un suono sull'orizzonte (entro 5°) usa solo gli altoparlanti
  dell'anello**: se il subset non ne ha (per esempio un subset solo cupola) il
  suono tace o resta fermo.
