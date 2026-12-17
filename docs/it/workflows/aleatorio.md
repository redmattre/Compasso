# Movimento casuale con Aleatorio

**Aleatorio** fa saltare il suono da un punto casuale all'altro, con un tempo
di attesa casuale fra i salti. Le zone dicono dove possono cadere i punti, e i
loro pesi quanto spesso viene scelta ciascuna zona.

## L'impostazione di base

1. Scegli **Aleatorio** nella barra superiore.
2. Imposta il **Rate**: il tempo di attesa fra i salti viene estratto ogni
   volta fra le due maniglie. Da 200 ms a 1 s dà un movimento vivace e
   irregolare; da 2 a 6 s uno lento. Doppio clic sulla barra per unire le
   maniglie e avere un impulso regolare.
3. Imposta lo **Smooth**: 0% = salti netti, 50% = ogni travaso dura metà del
   tempo di attesa, 100% = il suono scivola sempre da un punto al successivo.
4. Premi **Play**.

## Scegliere dove cadono i punti

Ogni punto cade dentro una delle zone accese. Apri **Zone Weights** per
decidere quanto spesso viene scelta ciascuna zona:

- pesi uguali (la partenza, 1 per ogni zona): ogni zona esce con la stessa
  frequenza, che sia larga o stretta;
- pesi 1, 1, 4: la terza zona esce quattro volte più spesso di ciascuna delle
  altre;
- peso 0: quella zona non viene mai scelta (resta raggiungibile dagli altri
  tipi di movimento e a mano);
- tutti i pesi a 0: pesatura spenta, le zone larghe escono più spesso di
  quelle strette, in proporzione alla loro larghezza.

I pesi sono salvati nei preset, quindi una sequenza di preset può spostare il
"baricentro" del movimento da un'area all'altra.

## Tenere distanti i punti

Con **Mode** su **Simple**, due punti consecutivi possono cadere molto vicini.
**Distributed** vieta la metà della zona attorno al punto precedente (quando
il nuovo punto cade nella stessa zona), così ogni salto si sente chiaramente.

## Suonare sugli altoparlanti: Lock on Speaker

Con **Lock on Speaker** acceso, ogni punto viene portato sull'altoparlante
attivo più vicino dentro la sua zona. Il suono esce allora sempre da un solo
altoparlante: un movimento "puntinista", più vicino al modo classico di
spostare il suono fra altoparlanti. Combinalo con:

- **Smooth** a 0% per tagli netti da un altoparlante all'altro;
- un **Decay** breve (50–200 ms) perché ogni altoparlante risuoni un attimo
  dopo che il suono l'ha lasciato.

## Idee

- Una zona larga davanti con peso 4 e una piccola dietro con peso 1: il suono
  vive soprattutto davanti, con apparizioni occasionali dietro.
- **Smooth** al 100% con un Rate lungo: un vagare lento e continuo.
- Usa il selettore dei **subset** per limitare il movimento a una parte
  dell'impianto senza cambiare le zone.
