# Pannello del movimento

La parte destra della finestra mostra i parametri del tipo di movimento scelto
nella barra superiore. La riga **Rate** in alto è comune; le righe sotto
cambiano con il tipo di movimento.

Tutti i valori di questa pagina sono salvati nei [preset](presets.md). Ogni
tipo di movimento ricorda anche i suoi parametri: passando da Perimetro ad
Aleatorio e ritorno, ritrovi i valori che avevi. Fa eccezione il **Rate**: è
un solo valore, comune a tutti i tipi di movimento.

## Rate

Un doppio cursore con un minimo e un massimo. Nonostante il nome, entrambi i
valori sono **tempi**, non velocità: un valore più grande vuol dire un
movimento **più lento**.

| Movimento | Cosa vuol dire Rate |
|---|---|
| **Perimetro** | Il **tempo di un giro completo**. Si usa una sola maniglia (il minimo è nascosto). Partenza 1.0 s. |
| **Aleatorio** | Il **tempo di attesa fra due salti casuali**: ogni attesa è estratta a caso fra il minimo e il massimo. Partenza da 200 ms a 1.0 s. |

- Intervallo fino a 10 s (il minimo è 5 ms), con una scala più fine sui
  valori brevi.
- Trascina una maniglia, o clicca la barra per spostare quella più vicina.
- In Aleatorio, **doppio clic** sulla barra unisce le due maniglie in una
  (un'attesa fissa), un altro doppio clic le separa.
- Il [moltiplicatore di velocità](top-bar.md#moltiplicatore-di-velocita) nella
  barra superiore divide questi tempi: a 2.00x tutto succede due volte più in
  fretta.

!!! note "Leggere il valore"
    L'unità è scritta una volta sola, dopo il massimo: con 200 e 1000 ms la
    riga mostra `200–1.0 s`, che vuol dire *da 200 ms a 1.0 s*.

!!! warning
    Evita di portare il Rate a 0: il movimento smette di funzionare bene.
    Tieni almeno qualche millisecondo.

## Perimetro

Una rotazione a velocità costante attorno al cerchio. Dentro una zona il suono
gira alla velocità angolare vera; a un vuoto fra due zone salta alla zona
successiva e lì aspetta che la rotazione la raggiunga, così un giro dura
sempre il tempo di **Rate**. Vedi [Rotazioni con Perimetro](../workflows/perimetro.md).

**Direction** — **Clk** (orario) o **AntiClk** (antiorario). Partenza
**AntiClk**. Cambiandolo mentre suona, la rotazione si inverte da dove si
trova, senza salti.

**Elevation** — l'altezza della rotazione, da 0 a 1, come frazione della
fascia di altezza di ogni zona: 0 = fondo della fascia, 1 = cima. Partenza 0,
il fondo della fascia, che con la zona di partenza è l'orizzonte. Ignorato
quando l'Elevation LFO è acceso.

**Tilt** — inclina il piano della rotazione attorno all'asse davanti–dietro,
da −90° a 90° (partenza 0°). A 0° il suono gira in orizzontale; a 90° percorre
un cerchio verticale davanti – sopra – dietro – sotto; in mezzo, un cerchio
inclinato. Il cerchio inclinato è alzato dell'altezza di Elevation (o
dell'LFO), e il Tilt agisce solo mentre Perimetro suona.

!!! tip "Il Tilt vuole zone alte"
    Un cerchio inclinato attraversa molte altezze. Una zona con una fascia di
    altezza sottile viene toccata solo dove il cerchio passa proprio per
    quell'altezza. Usando il Tilt, dai alle zone una fascia ampia (o usa la
    modalità sfera).

### Elevation LFO

Un gruppo che anima l'altezza della rotazione. Clicca il suo titolo per
aprirlo.

**Enable** — **Off** / **On** (partenza Off). Se acceso, l'altezza viene
dall'LFO e il cursore **Elevation** è ignorato.

**LFO Freq** — velocità dell'LFO, da 0 a 40 Hz (partenza 1 Hz). Non dipende
dal moltiplicatore di velocità.

**LFO Wave** — la forma: **Sine** (sinusoide), **Tri** (triangolo), **Up**
(rampa che sale), **Down** (rampa che scende), **Bin** (quadra: salta fra il
fondo e il livello di Depth). Partenza **Sine**.

**LFO Depth** — quanto si spinge, da 0 a 1 (partenza 0.5). Il movimento parte
sempre dal **fondo** della fascia: a 0.5 il suono si muove fra il fondo e la
metà della fascia, a 1 su tutta la fascia.

## Aleatorio

Salti casuali. A ogni passo il plugin sceglie una zona, poi un punto a caso
dentro di essa, e ci porta il suono con un
[travaso](../concepts/how-it-works.md#i-salti-e-le-due-voci); poi aspetta
(vedi **Rate**) e ricomincia. Vedi
[Movimento casuale con Aleatorio](../workflows/aleatorio.md).

**Smooth** — quanto dura ogni travaso, come percentuale del tempo di attesa
appena estratto, da 0 a 100% (partenza 50%). A 0% il suono salta; a 100%
sfuma da un punto al successivo per tutta l'attesa, quindi è sempre in
movimento fra due posti.

!!! note
    Mentre Aleatorio suona, lo Smooth prende il posto dell'**Interpolation
    Time** impostato in [Impostazioni: Audio](settings-audio.md#interpolation-time).

**Lock on Speaker** — **Off** / **On** (partenza Off). Se acceso, ogni punto
casuale viene portato sull'altoparlante attivo più vicino che si trova dentro
la zona corrente: il suono esce sempre da un altoparlante. Se nella zona
corrente non c'è nessun altoparlante attivo, il punto resta dov'è. Ogni
passaggio a un altoparlante nuovo è un salto, con il suo travaso.

**Mode** — come si sceglie il punto dentro la zona:

- **Simple**: ovunque nella zona, a caso. Due punti consecutivi possono cadere
  vicini.
- **Distributed**: quando il nuovo punto cade nella stessa zona del
  precedente, non può stare nella metà della zona (in orizzontale) centrata
  sul punto precedente, così i punti consecutivi sono ben distinti. L'altezza
  resta del tutto casuale.

### Zone Weights

Un gruppo con un numero per zona (nel colore della zona): la **probabilità**
che ogni zona venga scelta. Clicca il suo titolo per aprirlo.

- Valori da **0 a 12**, partenza **1** per ogni zona.
- Ogni zona è scelta in proporzione al suo peso. Con pesi 1 e 3, la seconda
  zona esce tre volte più spesso della prima.
- Un peso **0** vuol dire che Aleatorio non sceglie mai quella zona.
- Se **tutti** i pesi sono a 0 la pesatura è spenta (il titolo mostra *off*):
  le zone sono allora scelte in proporzione alla loro **larghezza**, quindi una
  zona larga esce più spesso di una stretta.
- Con pesi uguali (la partenza), ogni zona ha la stessa probabilità
  qualunque sia la sua larghezza.
- I pesi delle zone spente sono grigi.
- Trascina un numero in su o in giù per cambiarlo (++shift++ = più fine), o
  cliccalo e scrivi.
