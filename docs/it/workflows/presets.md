# Preset e morph

I preset fanno del plugin uno strumento per la forma: ogni slot è uno stato
della scena (zone, movimento, Spread, Decay), e passare da uno slot all'altro
cambia la scena in modo morbido.

## Costruire una serie di scene

1. Fai comparire la colonna dei preset (triangolo sul bordo sinistro del
   cerchio). Lo slot 1 contiene già la scena corrente.
2. Dai forma alla prima scena: zone, movimento, Rate, Spread, Decay.
3. Clicca il successivo slot **vuoto**: la scena corrente viene copiata lì e
   quello slot diventa il corrente.
4. Cambia quello che vuoi per la seconda scena: le modifiche vengono salvate
   nello slot 2 mentre le fai.
5. Ripeti per le scene successive.

!!! warning
    Ogni modifica finisce nello slot corrente. Per provare qualcosa senza
    perdere una scena, copiala prima cliccando uno slot vuoto.

## Passare da una scena all'altra

- **Clic** su uno slot: la scena si trasforma in quella in 800 ms.
- ++alt++ (++option++ su Mac) + clic: cambio immediato, senza morph.
- **Barra del morph**: trascina lungo la barra sottile accanto agli slot per
  attraversare le scene a mano, lentamente quanto vuoi. La posizione fra due
  slot è una vera fusione dei due.

Durante un morph lati e altezze delle zone, Rate, Spread e Decay scivolano; il
tipo di movimento, i suoi parametri, il subset e la modalità semisfera/sfera
cambiano a metà.

## Riorganizzare

- ++shift++ + trascinamento di uno slot su un altro per scambiarli.
- ++ctrl++ + clic per cancellare uno slot (i successivi salgono).

## Suggerimenti

- Le zone che si spostano da un preset all'altro girano attorno al cerchio per
  la via più breve: una zona davanti può diventare una zona a destra in un
  solo gesto morbido.
- Due preset con le stesse zone e uno **Spread** diverso danno un morph che
  "apre" e "chiude" il suono.
- Una zona spenta, durante un morph, nasce dal suo lato sinistro (o si
  richiude su di esso).
- Richiamare i preset dalla timeline della DAW non è ancora possibile: i
  preset si richiamano dalla finestra del plugin. Per cambiamenti nel tempo,
  automatizza i singoli parametri (vedi
  [Elenco dei parametri](../reference/parameters.md)).
