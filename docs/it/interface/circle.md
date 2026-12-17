# Il cerchio

Il cerchio è dove vedi lo spazio e lo modifichi. Ha due viste: dall'alto
(**2D**, quella di partenza) e in prospettiva (**3D**).

## Leggere la vista 2D

La vista 2D è la sfera vista **dall'alto**:

- l'**alto** del cerchio è il davanti, il lato destro è la tua destra;
- il **bordo** è l'orizzonte (elevazione 0°), il **centro** è lo zenit (90°);
  la distanza dal centro segue il coseno dell'elevazione, quindi un suono a
  45° sta a circa il 70% del raggio e uno a 60° a metà;
- in questa vista i suoni sotto l'orizzonte non si distinguono da quelli
  sopra: per quello usa la vista 3D.

Cosa ci vedi:

- le **zone**: spicchi colorati (vedi [Zone](#zone));
- **il suono** e la sua scia (vedi [Il suono](#il-suono));
- gli **altoparlanti** (a richiesta): piccole forme grigie fuori dal bordo,
  all'azimut degli altoparlanti. In 2D sono disegnati solo quelli vicini
  all'orizzonte (fra 0° e 5°), e solo quelli del subset scelto.

![Zone in 2D](../assets/img/circle-zones-2d.png){ width="320" }

## Il suono

Il suono è disegnato come la sua **impronta**: l'area della sfera che occupa.

- A **Spread 0** è un **pallino nero** pieno.
- Man mano che lo Spread cresce il pallino sfuma (sparisce verso il 10% del
  cursore) e al suo posto compare una forma più larga e sfumata. Un piccolo
  **pallino grigio** segna allora la posizione esatta.
- In VBAP, sull'orizzonte, la forma è un **arco lungo il bordo**, perché lì
  VBAP allarga il suono solo lungo l'anello.
- In AMBI, all'ordine più basso, tutto il cerchio è tinto in modo uniforme: il
  suono non ha più direzione.
- Con un **Decay** più lungo di 20 ms, un alone segue il suono
  e sfuma nel tempo di Decay.
- Nelle modalità stereo c'è una forma per canale, e il pallino grigio segna il
  centro della coppia.
- Durante un [travaso](../concepts/how-it-works.md#i-salti-e-le-due-voci) vedi
  entrambe le voci: una si rimpicciolisce mentre l'altra cresce.

**Per muovere il suono a mano**, afferra il pallino nero (o quello grigio) e
trascinalo. Il suono resta dentro le zone: se lo trascini in un vuoto, si
aggancia al bordo della zona più vicina. Funziona a trasporto fermo: mentre un
movimento suona, il movimento ha la precedenza e trascinare non sposta il
suono (vedi [Problemi noti](../reference/known-issues.md)).

Che cosa significano le forme:
[Rendering, Spread e Decay](../concepts/rendering.md).

## Zone

### Creare una zona

Clicca su un'**area vuota** dentro il cerchio (quando è possibile compare un
piccolo **+** accanto al puntatore). Nasce una zona larga 45°, su tutta
l'altezza (da 0° a 90°), centrata dove hai cliccato. Se lo spazio non basta
viene stretta; se sull'orizzonte non c'è proprio posto, viene messa sopra una
zona esistente, in una fascia di altezza libera. Fino a 8 zone.

### Modificare una zona

Porta il puntatore sopra una zona: compaiono le sue **maniglie**.

| Maniglia | Dove | Cosa fa |
|---|---|---|
| Pallino colorato | sul bordo, a metà della zona | trascina per **spostare** tutta la zona |
| Pallini bianchi con freccia | sui due lati | trascina per spostare **quel lato** |
| Pallino bianco | sulla linea di mezzo, dentro la zona | trascina **in su** per **allargare** la zona, **in giù** per stringerla, in modo simmetrico |

Le posizioni vanno a passi di 0.5°. Una modifica che farebbe sovrapporre due
zone semplicemente non viene applicata.

**Doppio clic su una maniglia** per scrivere il valore: lato sinistro, lato
destro, centro o apertura, in gradi (lati e centro: 0 = davanti, positivo =
orario, da −180 a 180; apertura: da 1 a 359.5). **Invio** conferma, **Esc** annulla.

### Pulsanti delle zone

Gli 8 pulsanti colorati sotto il cerchio accendono e spengono le zone. Di
partenza sono nascosti: clicca il piccolo **triangolo sul bordo inferiore**
del cerchio per farli comparire. È **l'unico modo per spegnere una zona**: dal
cerchio non si cancella. Una zona spenta non conserva la sua forma:
riaccendendola dal suo pulsante viene collocata una nuova zona di 45° in
un'area libera.

### Fascia di altezza

Il doppio cursore verticale a destra del cerchio imposta l'**elevazione
minima e massima** della **zona selezionata**; il cursore prende il colore di
quella zona. La zona selezionata è l'ultima su cui hai portato il puntatore:
passa sopra la zona, poi vai sul cursore senza passare sopra un'altra zona.

- Trascina le due maniglie, o clicca la barra per spostare quella più vicina.
- Doppio clic su una maniglia per scrivere il valore.
- Il piccolo pulsante in cima passa la zona fra **semisfera** (da 0° a 90°) e
  **sfera** (da −90° a 90°). Tornando a semisfera i valori negativi salgono a
  0°.

## Testine

I due cursori sottili muovono il suono a mano quando nessun movimento suona:

- **A**, sotto il cerchio: la posizione **lungo le zone**, dall'inizio della
  prima zona alla fine dell'ultima, saltando i vuoti;
- **H**, accanto al cursore dell'altezza: l'**altezza dentro la fascia** della
  zona in cui si trova il suono (in basso = minimo, in alto = massimo di
  quella zona).

Mentre un movimento suona, entrambe lo seguono. Vedi
[Zone e testine](../concepts/zones.md#le-testine).

## La vista 3D

Il pulsante **3D** (in basso a destra) passa a una vista in prospettiva della
sfera; poi riporta **2D** per tornare indietro.

- **Trascina sullo sfondo** per girare la vista attorno all'asse verticale.
- Le zone sono disegnate come porzioni di sfera alla loro altezza vera, gli
  altoparlanti nella loro posizione vera (quelli del subset scelto, come in
  2D), e il suono alla sua elevazione vera, anche sotto
  l'orizzonte.
- Passa sopra una zona per far comparire le maniglie. Oltre a quelle
  dell'azimut della vista 2D ci sono due **maniglie dell'altezza** (minimo e
  massimo): trascinale in su e in giù, o fai doppio clic per scrivere un
  valore.

Nella vista 3D non si creano zone con un clic e non si trascina il suono:
torna alla 2D per farlo. La vista e il suo angolo si salvano con il progetto.

![Zone in 3D](../assets/img/circle-zones-3d.png){ width="320" }

## Pulsanti della vista

- **Altoparlante** (in basso a sinistra): mostra o nasconde gli altoparlanti
  sul cerchio.
- **3D / 2D** (in basso a destra): cambia vista.

## Modalità stereo

Il pulsante nell'**angolo in alto a sinistra** sceglie cosa succede ai due
canali d'ingresso: **Single (mono sum)**, **Stereo small**, **Stereo large**,
**Double mirrored**, **Double opposite**. La sua icona cambia con la modalità.
Vedi [Sorgenti stereo](../concepts/rendering.md#sorgenti-stereo). La modalità
stereo si salva con il progetto ma non fa parte dei preset.

## Subset di altoparlanti

Il pulsante nell'**angolo in alto a destra** sceglie su quale subset
dell'impianto suona questa istanza. Il menu elenca solo i subset a cui
appartiene almeno un altoparlante (si definiscono in
[Impostazioni: Rig](settings-rig.md#subset)); il nome di quello scelto
("Subset A", o il nome che gli hai dato) compare accanto al pulsante. Si può scegliere un solo subset alla volta.

Il subset cambia quali altoparlanti suonano, quali sono disegnati sul cerchio
e l'apertura delle coppie **Stereo small/large**. È salvato nei preset.
