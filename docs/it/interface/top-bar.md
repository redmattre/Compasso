# Barra superiore

Da sinistra a destra.

## Crediti

Il logo a sinistra apre una piccola finestra con il nome, lo sviluppatore e il
**numero di build**. Indica il numero di build quando
[segnali un problema](../feedback.md).

## Play / Pause

Avvia e ferma il tipo di movimento scelto.

- **Play** avvia il movimento scelto nel menu accanto.
- **Pause** lo ferma. Il suono resta dov'era e puoi muoverlo a mano
  (trascinandolo sul cerchio, o con le testine).
- Scegliere un altro tipo di movimento **non lo avvia** da solo; ma se il
  trasporto sta già suonando, il nuovo movimento subentra subito.

Lo stato di play/pausa si salva con il progetto.

## Tipo di movimento

Il menu che riporta **Perimetro** sceglie come si muove il suono quando premi
**Play**:

- **Perimetro**: una rotazione continua attorno al cerchio;
- **Aleatorio**: salti casuali da un punto all'altro.

Ogni tipo ha i suoi parametri nel [pannello del movimento](movement-panel.md).
Il tipo di movimento è salvato nei [preset](presets.md).

## Moltiplicatore di velocità

Il valore **1.00x** moltiplica la velocità del movimento, da **0.10x** a
**10x**: 2.00x è due volte più veloce, 0.50x la metà. Agisce sopra il **Rate**
ed è comodo per rallentare o accelerare tutto senza toccare le altre
impostazioni.

- Trascina in su o in giù per cambiarlo (++shift++ = fine).
- Doppio clic (o triplo clic) lo riporta a **1.00x**.

Si salva con il progetto ma **non** fa parte dei preset. Il suo suggerimento
dice ancora *"Mockup (non collegato)"*: è superato, il controllo funziona.

## SUB

Il livello della mandata al subwoofer, da **−inf** a **+6 dB** (partenza
**0.0dB**). Passandoci sopra compare la scritta **SUB**.

- Trascina per cambiarlo, circa 0.3 dB per pixel (++shift++ = più fine).
- Doppio clic per scrivere un valore in dB (`-inf` è accettato).
- Triplo clic per riportarlo a 0 dB.

!!! note
    Il sub si sente solo quando **Sub Channel** in
    [Impostazioni: Audio](settings-audio.md#sub-channel) è impostato su
    un'uscita (di partenza è 0 = spento). La mandata è una copia a banda
    intera dell'ingresso, senza filtri. Con **AMBI** e uscita **ambiX** il
    controllo è grigio: lì il sub è chiuso.

## Decay

Quanto il suono resta nelle direzioni che ha lasciato, da **0** a **5 s**
(partenza **5ms**). Passandoci sopra compare la scritta **DECAY**. Che cosa fa
esattamente dipende dall'algoritmo: vedi
[Decay](../concepts/rendering.md#decay-quanto-resta-il-suono).

- Trascina per cambiarlo; la scala è più fine vicino a zero.
- ++shift++ + trascinamento si muove a passi di esattamente 1 ms.
- Doppio clic per scrivere un valore **in millisecondi**.
- Triplo clic per riportarlo a 5 ms.

I valori sotto il secondo sono mostrati in ms, da un secondo in su in secondi.
Il Decay è uguale per tutti i tipi di movimento ed è salvato nei preset.

## Spread

Il cursore senza scritta, a destra del Decay: quanto è largo il suono. Clicca
o trascina in qualunque punto. Non c'è un numero: la forma disegnata sul
cerchio mostra il risultato. In **VBAP** va da un punto a una calotta di 90°;
in **AMBI** abbassa l'ordine ambisonico fino a 0 (omnidirezionale). Dettagli:
[Spread](../concepts/rendering.md#spread-quanto-e-largo-il-suono).

Lo Spread è ricordato **separatamente per ogni tipo di movimento e per ogni
algoritmo**: passando da VBAP ad AMBI, o da Perimetro ad Aleatorio, torna il
valore che avevi usato lì. Il valore corrente è salvato nei preset.

## Algoritmo

Il pulsante che riporta **VBAP** sceglie il renderer:

- **VBAP**: distribuzione fra gli altoparlanti più vicini;
- **AMBI**: Ambisonics. Se viene decodificato sui tuoi altoparlanti o mandato
  fuori come segnale ambiX si sceglie in
  [Impostazioni: Audio](settings-audio.md#output).

Lo stesso menu si ripete in cima alla finestra delle impostazioni.
L'algoritmo si salva con il progetto ma **non** fa parte dei preset. Vedi
[I tre algoritmi](../concepts/rendering.md#i-tre-algoritmi).

## Impostazioni

Il pulsante con tre piccoli cursori apre la finestra delle impostazioni, con
le schede [**Rig**](settings-rig.md), [**Audio**](settings-audio.md) e
[**Network**](settings-network.md). Si chiude con lo stesso pulsante o con
**Esc**.

Il **#1** accanto è un'etichetta dell'istanza; in questa versione riporta
sempre #1.
