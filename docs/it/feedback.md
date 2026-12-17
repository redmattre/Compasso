# Segnalazioni e contributi

{{ product }} è open source e si sviluppa in modo aperto su GitHub:
[{{ repo }}]({{ repo }}). Come tester della prima ora puoi dargli forma: ogni
segnalazione, idea e domanda aiuta.

Tutte le segnalazioni passano dagli **Issues** del repository. Serve un
account GitHub (gratuito).

## Segnalare un bug

1. Controlla i [Problemi noti](reference/known-issues.md) e gli
   [issues aperti]({{ repo }}/issues): forse è già noto. Se lo è, aggiungi
   quello che sai a quell'issue invece di aprirne uno nuovo.
2. Apri un [nuovo issue]({{ repo }}/issues/new/choose) e scegli
   **Bug report**.
3. Compila il modulo. Le cose più utili da indicare:
    - il **numero di build** (clicca il logo in alto a sinistra nel plugin);
    - il tuo sistema (macOS o Windows, versione) e la tua DAW (nome,
      versione);
    - l'algoritmo (VBAP, AMBI Decoder, AMBI ambiX) e il tipo di movimento;
    - **cosa hai fatto, cosa ti aspettavi, cosa è successo invece**, passo per
      passo, così che qualcun altro possa riprodurlo;
    - se riguarda l'impianto, il file dell'impianto (**Save** nella scheda
      Rig);
    - uno screenshot o una breve registrazione dello schermo, quando il
      problema si vede.

Un problema per issue: così è più facile seguirli e chiuderli.

Il modulo è in inglese, ma puoi scrivere anche in italiano.

## Chiedere una funzione

Apri un [nuovo issue]({{ repo }}/issues/new/choose) e scegli **Feature
request**. Descrivi prima la situazione musicale o tecnica (cosa stai cercando
di fare) e poi la tua idea di soluzione: spesso la situazione porta a una
soluzione migliore della prima idea.

## Domande e impressioni

Qualcosa di poco chiaro nel manuale, un comportamento su cui non sei sicuro,
un'impressione dopo una prova: apri anche in questo caso un issue (scegli
**Bug report** o **Feature request**, quello più vicino, oppure un issue
vuoto). Le impressioni da sale vere e impianti veri sono preziose.

## Proporre modifiche (pull request)

Codice, interfaccia e questo manuale si possono migliorare con le **pull
request**:

1. Fai un fork del repository su GitHub e crea un branch per la tua modifica.
2. Fai la modifica. Il [README]({{ repo }}#readme) del repository spiega come
   è organizzato il progetto e come compilare il plugin.
3. Apri una pull request descrivendo cosa cambia e perché, e come l'hai
   provata.

Le pull request piccole e mirate sono più facili da rivedere. Per le modifiche
più grandi, apri prima un issue per discutere l'idea.

### Migliorare questo manuale

Ogni pagina ha un pulsante **modifica** (la matita in alto a destra) che apre
il sorgente della pagina su GitHub: puoi proporre una correzione direttamente
da lì. Le pagine sono file Markdown in `docs/it/` (italiano) e `docs/en/`
(inglese). Per vedere il sito sul tuo computer mentre lo modifichi:

```
pip install -r docs-tools/requirements.txt
mkdocs serve
```

e apri <http://127.0.0.1:8000/it/>.

## Licenza

{{ product }} sarà pubblicato come open source. La licenza è in via di
definizione e verrà pubblicata nel repository.
