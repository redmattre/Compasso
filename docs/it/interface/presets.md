# Preset

Ogni istanza ha un banco di **16 preset**: istantanee della scena che puoi
richiamare, o fra cui fare il morph.

## Mostrare la colonna dei preset

La colonna di partenza è nascosta. Clicca il piccolo **triangolo sul bordo
sinistro** del cerchio per farla comparire: una colonna di slot numerati da 1
a 16, con accanto una sottile **barra del morph**.

## Cosa contiene un preset

| Salvato nel preset | Non salvato (uguale per tutti i preset) |
|---|---|
| le 8 zone: posizione, larghezza, fascia di altezza, semisfera/sfera | l'algoritmo (VBAP / AMBI) |
| il subset di altoparlanti | la modalità stereo |
| il tipo di movimento e tutti i suoi parametri | il livello **SUB** |
| **Rate** (minimo e massimo) | il moltiplicatore di velocità |
| **Spread** (il valore del tipo di movimento e dell'algoritmo correnti) | la posizione delle testine |
| **Decay** | tutto ciò che sta nella finestra delle impostazioni |

## Usare gli slot

| Azione | Cosa succede |
|---|---|
| Clic su uno slot **pieno** | Morph dalla scena corrente a quel preset (800 ms). |
| ++alt++ (++option++ su Mac) + clic su uno slot pieno | Lo richiama **subito**, senza morph. |
| Clic su uno slot **vuoto** | Salva la scena corrente come **nuovo preset**, nel primo slot libero. |
| ++ctrl++ + clic su uno slot (anche su Mac) | **Cancella** quel preset; i successivi salgono di un posto. L'ultimo preset rimasto non si può cancellare. |
| ++shift++ + trascinamento di uno slot su un altro | **Scambia** i due preset. |

Gli slot pieni partono sempre da 1, senza buchi. All'avvio lo slot 1 contiene
già la scena corrente.

!!! warning "I preset si salvano da soli"
    Non c'è un pulsante *Store*: **ogni modifica viene salvata subito nel
    preset corrente** (spostare una zona, cambiare lo Spread o un parametro del
    movimento, e così via). Per tenere intatta una versione, clicca prima uno
    slot **vuoto** per farne una copia, poi continua a modificare la copia.

## Il morph

**Cliccando** uno slot pieno ci si arriva in modo morbido, in 800 ms: lati e
altezze delle zone, Rate, Spread e Decay scivolano da un preset all'altro,
direttamente, senza passare per i preset intermedi.

La **barra del morph** permette di farlo a mano: trascina lungo di essa per
fondere in continuo i preset vicini. I due slot che si stanno fondendo sono
evidenziati.

Alcune cose non possono scivolare e cambiano a metà del morph: il tipo di
movimento e i suoi parametri, il subset di altoparlanti, la modalità
semisfera/sfera delle zone.

!!! note
    Se modifichi qualcosa mentre la barra del morph è fra due slot, la scena
    fusa viene salvata nello slot più vicino.

In questa versione il tempo del morph è fisso a 800 ms. Il campo **Preset
Interpolation Time** delle impostazioni non è ancora collegato.

## Preset e DAW

I 16 preset si salvano con il progetto, insieme al resto dello stato del
plugin. Sono indipendenti dal sistema di preset della DAW: se salvi un preset
del plugin dalla DAW, contiene tutto lo stato, preset compresi.

Il morph avviene dentro la finestra del plugin: a finestra chiusa, un morph in
corso non avanza.
