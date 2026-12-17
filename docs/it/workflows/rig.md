# Configurare l'impianto

L'impianto è la prima cosa da impostare in una sala nuova. Fallo una volta,
salvalo in un file e riusalo.

## Da un file di impianto IEM

Se hai già l'impianto in un file JSON della suite IEM (per esempio esportato
da AllRADecoder):

1. Apri le impostazioni (tre cursori nella barra superiore), scheda **Rig**.
2. Clicca **Load** e scegli il file.
3. Leggi il messaggio accanto ai pulsanti: dice quanti altoparlanti sono stati
   caricati e se qualcosa è stato cambiato (altoparlanti immaginari saltati,
   canali rinumerati, distanze limitate a 50 m).
4. Controlla l'ordine: la prima riga riceve l'uscita 1. Nei file IEM l'ordine
   segue il campo **Channel**.

## A mano

1. Cancella gli altoparlanti di esempio che non ti servono (seleziona una
   riga, poi il cestino), oppure tienili e modificane i valori.
2. Aggiungi altoparlanti con **+** e scrivi la loro posizione:
    - **Az**: azimut, 0 = davanti, 90 = destra, −90 = sinistra, 180 = dietro;
    - **El**: elevazione, 0 = altezza delle orecchie, 90 = zenit;
    - **Dist**: distanza in metri (solo per il disegno, vedi la nota in
      [Impostazioni: Rig](../interface/settings-rig.md#lelenco-degli-altoparlanti)).
   Se preferisci, scrivi invece **X / Y / Z** in metri.
3. Metti le righe **nell'ordine delle tue uscite** trascinando la maniglia a
   sinistra di ogni riga. Rinominale se serve (doppio clic sul nome).
4. Guarda l'anteprima a sinistra: è il modo più rapido di accorgersi di un
   altoparlante fuori posto.

!!! tip "Controlla l'orientamento"
    Metti il suono a mano davanti nel cerchio (in alto): deve arrivare
    dall'altoparlante frontale. Poi sul lato destro: deve arrivare da destra.
    Se destra e sinistra sono scambiate, gli azimut hanno il segno sbagliato.

## Subset

Definisci dei subset se vuoi che alcune istanze suonino solo su una parte
dell'impianto:

1. Clicca il pulsante **G** di ogni altoparlante e spunta le sue lettere. Per
   esempio: tutti gli altoparlanti in **A**, l'anello basso anche in **B**,
   quelli alti anche in **C**.
2. Dai un nome ai subset con la matita sotto l'anteprima (*Tutti*, *Anello*,
   *Cupola*).
3. Nella barra superiore, il pulsante dei subset (angolo in alto a destra del
   cerchio) ora li elenca: scegli quello che deve usare questa istanza.

Ogni altoparlante deve appartenere ad almeno un subset, altrimenti non suona
mai.

## Salvalo

Clicca **Save** e scegli dove scrivere il file. Puoi ricaricarlo in qualunque
progetto, e aprirlo anche nei plugin IEM.

## Più istanze

Con la scheda Rig su **global** (la partenza), tutte le istanze sul computer
usano lo stesso impianto: lo modifichi una volta, in qualunque istanza. Vedi
[Più istanze](instances.md).
