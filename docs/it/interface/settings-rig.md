# Impostazioni: Rig

La scheda **Rig** descrive i tuoi altoparlanti: dove sono, quale uscita
alimenta ciascuno, a quali subset appartengono. Si apre con il pulsante delle
impostazioni nella barra superiore.

A sinistra un'**anteprima** 3D dell'impianto e l'elenco dei **subset** in uso;
a destra l'**elenco degli altoparlanti**. I divisori fra queste aree si
possono trascinare.

## L'elenco degli altoparlanti

Ogni riga è un altoparlante:

| Colonna | Significato |
|---|---|
| Maniglia (sei puntini) | trascina per cambiare l'ordine |
| **G** (Tag) | i subset a cui appartiene: clicca per cambiarli |
| Numero | un'etichetta per l'altoparlante; doppio clic per cambiarla |
| Nome | doppio clic per rinominare |
| **Az** | azimut in gradi, da −180 a 180: 0 = davanti, positivo = destra, negativo = sinistra |
| **El** | elevazione in gradi, da −90 a 90 |
| **Dist** | distanza in metri, da 0 a 50 |
| **X Y Z** | la stessa posizione in metri: X = destra, Y = davanti, Z = in alto |

Modificare **Az / El / Dist** aggiorna **X / Y / Z** e viceversa. Clicca un
valore per scriverlo, o trascina in su e in giù sopra di esso per cambiarlo.
Clicca una riga (o il suo punto nell'anteprima) per selezionare
l'altoparlante.

- **+** (sotto l'elenco) aggiunge un altoparlante davanti, a 1 m, nel subset A.
- Il **cestino** cancella l'altoparlante selezionato. Non si può annullare.

!!! danger "L'ordine dell'elenco è l'ordine delle uscite"
    La prima riga riceve l'**uscita 1**, la seconda l'uscita 2, e così via. Il
    **numero** mostrato in ogni riga è solo un'etichetta: cambiarlo non cambia
    l'uscita. Riordinare o cancellare righe **sì**: cancella la riga 3 e ogni
    altoparlante sotto di essa sale di un'uscita. Controlla l'instradamento
    dopo ogni cambio d'ordine.

Il massimo è **64** altoparlanti (e in questa versione l'uscita 64 è muta,
vedi [Problemi noti](../reference/known-issues.md)). La tabella permette di
aggiungere altre righe, ma al motore audio arrivano solo le prime 64;
**Load** rifiuta i file con più di 64 altoparlanti.

!!! note "La distanza"
    La distanza serve a disegnare l'impianto ed è salvata nei file, ma in
    questa versione non cambia il suono: tutti gli altoparlanti sono trattati
    come se fossero alla stessa distanza. L'allineamento di guadagno e ritardo
    per altoparlanti a distanze diverse va fatto fuori dal plugin.

## Subset

Ogni altoparlante può appartenere a uno o più **subset**, indicati con le
lettere da **A** a **P**. I subset permettono di usare un impianto per scopi
diversi: per esempio A = tutto l'impianto, B = l'anello basso, C = la cupola.
Nella barra superiore scegli poi su quale subset suona questa istanza
([Subset di altoparlanti](circle.md#subset-di-altoparlanti)).

- Clicca il pulsante **G** di un altoparlante: si apre una griglia di lettere.
  Clicca le lettere per aggiungerle o toglierle (un altoparlante può stare in
  più subset); clicca fuori o premi **Esc** per chiudere.
- I nuovi altoparlanti partono nel subset A.
- L'elenco sotto l'anteprima mostra i subset in uso. Clicca la matita per dare
  un nome a un subset (per esempio *Anello*, *Cupola*): è il nome che vedi nel
  menu della barra superiore.

!!! warning
    Un altoparlante che non appartiene a **nessun** subset non suona mai.

## L'anteprima

La vista 3D a sinistra mostra l'impianto dall'alto e in prospettiva. La
griglia sul pavimento si adatta alla grandezza dell'impianto. Gli
altoparlanti in alto hanno una linea tratteggiata fino al pavimento.
**Trascina** sullo sfondo per girarla, **doppio clic** per tornare alla vista
iniziale.

## Load e Save

I due pulsanti in basso a destra leggono e scrivono l'impianto come **file
JSON nel formato della suite IEM** (quello di AllRADecoder), così puoi
scambiare impianti con quei plugin.

**Load** sostituisce tutto l'impianto con il contenuto del file:

- gli azimut vengono convertiti (IEM li conta in senso antiorario, il plugin
  in senso orario): un altoparlante a sinistra resta a sinistra;
- gli altoparlanti vengono ordinati secondo il loro numero **Channel** e
  rinumerati da 1; i buchi nella numerazione spariscono (il messaggio accanto
  ai pulsanti lo dice);
- **Radius** diventa la distanza in metri (fino a 50 m);
- gli altoparlanti *imaginary* (che servono al decoder IEM) vengono saltati;
- nomi e subset vengono letti se il file è stato salvato da {{ product }};
  altrimenti gli altoparlanti si chiamano SPK01, SPK02… e stanno nel
  subset A.

**Save** apre una finestra *Salva con nome* e scrive l'impianto corrente nello
stesso formato, con tre campi in più che legge solo {{ product }} (i nomi
degli altoparlanti, i loro subset e i nomi dei subset). I plugin IEM li
ignorano e leggono il resto.

Un messaggio accanto ai pulsanti riporta il risultato.

Se la scheda Rig è su **global**, un impianto caricato passa anche alle altre
istanze: vedi [Impostazioni: Network](settings-network.md).

## global / stray

In fondo alla scheda: **global** tiene questo impianto identico in tutte le
istanze del plugin su questo computer, **stray** rende questa istanza
indipendente. Partenza **global**. Vedi [Più istanze](../workflows/instances.md).
