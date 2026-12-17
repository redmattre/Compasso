# La prima sessione

Dieci minuti, da una traccia vuota a un suono che si muove sui tuoi
altoparlanti. Ogni passo rimanda alla pagina che lo spiega nel dettaglio.

## 1. Dire al plugin dove sono gli altoparlanti

Apri la finestra del plugin e clicca il pulsante delle **impostazioni** (tre
cursori, in alto a destra). La scheda **Rig** mostra l'elenco degli
altoparlanti. Il plugin parte con un impianto di esempio di 12 altoparlanti:
sostituiscilo con il tuo.

- Se hai già l'impianto in un file JSON della suite IEM (per esempio da
  AllRADecoder), clicca **Load** e sceglilo.
- Altrimenti modifica l'elenco: **+** aggiunge un altoparlante, poi scrivi il
  suo **Az** (azimut: 0 = davanti, positivo = verso destra), **El**
  (elevazione) e **Dist** (distanza in metri).

**L'ordine dell'elenco è l'ordine delle uscite**: il primo altoparlante riceve
l'uscita 1. Chiudi le impostazioni con **Esc**.
Approfondimento: [Configurare l'impianto](../workflows/rig.md).

## 2. Scegliere come rendere il suono

Nella barra superiore, il pulsante che riporta **VBAP** sceglie l'algoritmo.
Per ora lascia **VBAP**: è il modo più diretto di collocare un suono fra
altoparlanti veri. Approfondimento:
[Rendering, Spread e Decay](../concepts/rendering.md).

## 3. Posizionare il suono a mano

Con il trasporto fermo, il pallino nero sul cerchio **è** il suono.
Trascinalo: il suono lo segue. Il cerchio è una vista dall'alto: in alto è
davanti, il bordo è l'orizzonte, il centro è lo zenit.

## 4. Scegliere un movimento e premere Play

Accanto al pulsante **Play**, il menu che riporta **Perimetro** sceglie il
tipo di movimento:

- **Perimetro**: una rotazione continua.
- **Aleatorio**: salti casuali da un punto all'altro.

Premi **Play**. Con **Perimetro** il suono gira attorno al cerchio; il valore
**Rate** a destra è il tempo di un giro completo (1.0 s di partenza). Premi di
nuovo **Play** per fermarlo: il suono resta dov'è e puoi riprenderlo a mano.

## 5. Limitare dove può andare: le zone

All'inizio c'è una sola zona, che copre tutto il cerchio, dall'orizzonte allo
zenit. Clicca il piccolo triangolo sul bordo inferiore del cerchio per far
comparire i **pulsanti delle zone**, spegni la zona 1 e clicca su due punti
del cerchio vuoto: ottieni due zone nuove (spicchi colorati). Premi **Play**:
ora il suono viaggia solo dentro di esse, saltando i vuoti. Approfondimento:
[Zone e testine](../concepts/zones.md).

## 6. Allargarlo e farlo restare

- Trascina il cursore **Spread** (barra superiore, a destra dei valori in dB e
  in ms): il suono si allarga, e la forma sul cerchio cresce con lui.
- Trascina verso l'alto il valore **Decay** (riporta **5ms**): gli
  altoparlanti continuano a suonare per un po' dopo che il suono li ha
  lasciati, e sul cerchio compare una scia.

## 7. Salvare

Tutto si salva automaticamente con il progetto della DAW. Per tenere più
versioni nello stesso progetto, apri la colonna dei **preset** (il piccolo
triangolo sul bordo sinistro del cerchio) e clicca uno slot vuoto.
Approfondimento: [Preset](../interface/presets.md).

## E poi

- Capire la logica: [Come funziona](../concepts/how-it-works.md).
- Tutti i controlli, uno per uno: [La finestra principale](../interface/main-window.md).
