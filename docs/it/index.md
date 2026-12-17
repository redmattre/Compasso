# {{ product }}

**{{ product }}** è un panner spaziale 3D costruito attorno al *movimento*.
Invece di disegnare una traiettoria punto per punto, descrivi **dove** un
suono può andare (zone su una sfera di altoparlanti) e **come** deve muoversi
(un tipo di movimento: una rotazione, salti casuali…). Il plugin esegue quel
movimento in tempo reale sul tuo impianto, oppure come segnale ambisonico.

È un plugin VST3 (nella DAW compare come **{{ plugin }}**), per macOS e
Windows, con fino a 64 uscite. È sviluppato in collaborazione con Tempo
Reale.

!!! warning "Beta"
    Questa è una versione preliminare, consegnata ai primi tester. Alcune
    funzioni mancano ancora, qualcuna cambierà comportamento, e i bug sono
    previsti. La pagina [Problemi noti](reference/known-issues.md) elenca
    quello che sappiamo già. Se trovi altro, [diccelo](feedback.md): è la
    cosa più utile che puoi fare.

## Da dove cominciare

<div class="grid cards" markdown>

- **Prima volta?** Installa il plugin e fai muovere il primo suono in pochi
  minuti: [Installazione](getting-started/installation.md), poi
  [La prima sessione](getting-started/first-session.md).
- **Vuoi capire la logica?** Leggi [Come funziona](concepts/how-it-works.md):
  spiega in cinque minuti le idee su cui è costruita tutta l'interfaccia.
- **Cerchi un controllo?** La sezione [Interfaccia](interface/main-window.md)
  descrive ogni pulsante e parametro, e l'[Elenco dei parametri](reference/parameters.md)
  li raccoglie in una tabella.
- **Hai trovato un problema o hai un'idea?** Vedi
  [Segnalazioni e contributi](feedback.md).

</div>

## Cosa fa

- Muove una sorgente mono o stereo su **fino a 64 altoparlanti**, in 2D (un
  anello) o in 3D (una cupola o una sfera intera).
- Due **tipi di movimento** in questa versione: **Perimetro** (una rotazione
  continua) e **Aleatorio** (salti casuali, con probabilità per zona). A
  movimento fermo il suono si posiziona a mano.
- Fino a **8 zone**, ciascuna con il suo intervallo di azimut e la sua fascia
  di altezza: il suono va solo dove glielo permetti.
- Tre modi di rendere il suono: **VBAP** sugli altoparlanti, **Ambisonics**
  decodificato sugli altoparlanti, oppure un segnale **ambiX** grezzo (fino al
  7° ordine) per un decoder esterno o per registrare.
- **Spread** (quanto è largo il suono) e **Decay** (quanto resta dove è
  passato), visibili in tempo reale sul cerchio.
- **16 preset** per istanza, con morph dall'uno all'altro.
- Più istanze nello stesso progetto possono **condividere** l'impianto e le
  impostazioni audio.

## Questo manuale

Il manuale esiste in italiano e in inglese (selettore della lingua in alto).
I nomi dei pulsanti e dei parametri sono scritti come compaiono
nell'interfaccia, in inglese e in **grassetto**.
