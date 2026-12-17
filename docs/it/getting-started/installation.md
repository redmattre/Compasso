# Installazione

{{ product }} è un plugin **VST3** per macOS (Apple Silicon e Intel) e
Windows. Nella DAW compare come **{{ plugin }}** (produttore: Tempo Reale).
Ha un ingresso stereo e **64 uscite**.

!!! info "Quale DAW?"
    Durante la beta il plugin è stato provato soprattutto in **REAPER** su
    macOS, che gestisce senza fatica molti canali per traccia. Altre DAW
    dovrebbero caricarlo, ma il loro instradamento multicanale varia: se ne
    provi una, [facci sapere](../feedback.md) com'è andata. La versione per
    Windows è compilata automaticamente ed è stata provata ancora pochissimo.

## 1. Scaricare

A ogni modifica del progetto GitHub compila il plugin per entrambi i sistemi.

1. Apri la pagina del repository: [{{ repo }}]({{ repo }}).
2. Vai alla scheda **Actions** e apri l'esecuzione più recente del workflow
   **build** con la spunta verde.
3. In fondo alla pagina, sotto **Artifacts**, scarica
   **{{ plugin }}-mac** oppure **{{ plugin }}-windows**.

!!! note
    GitHub permette di scaricare gli artifact solo a chi ha fatto l'accesso, e
    li conserva per un tempo limitato. Le versioni successive saranno
    pubblicate anche come *Releases*, scaricabili da chiunque.

## 2. Installare

=== "macOS"

    1. Decomprimi **{{ plugin }}-mac.zip**: ottieni **{{ plugin }}.vst3**.
    2. Copialo in `~/Library/Audio/Plug-Ins/VST3/`
       (nel Finder: *Vai → Vai alla cartella…* e incolla il percorso).
    3. macOS blocca i plugin scaricati da internet. Apri il **Terminale** ed
       esegui:

        ```
        xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/{{ plugin }}.vst3
        ```

=== "Windows"

    1. Decomprimi **{{ plugin }}-windows.zip**: ottieni **{{ plugin }}.vst3**.
    2. Copialo in `C:\Program Files\Common Files\VST3\`.
    3. L'interfaccia usa **WebView2** di Microsoft, che di norma è già presente
       in Windows 10 e 11. Se la finestra del plugin resta vuota, installa il
       *WebView2 Runtime* dal sito di Microsoft.

Poi fai cercare i plugin alla DAW. In REAPER: *Preferences → Plug-ins → VST →
Re-scan*.

## 3. Preparare una traccia (REAPER)

1. Inserisci **{{ plugin }}** sulla traccia che porta il tuo suono (mono o
   stereo).
2. Clicca il pulsante **Route** della traccia e porta **Track channels** almeno
   al numero dei tuoi altoparlanti (64 se vuoi avere tutto a disposizione).
3. Nella stessa finestra, sotto **Audio hardware outputs**, manda i canali
   della traccia alle uscite della scheda audio (scegli una sorgente
   multicanale, per esempio 1–16, a partire dalla prima uscita della scheda).

L'uscita 1 del plugin alimenta l'altoparlante 1 del tuo impianto, l'uscita 2
l'altoparlante 2, e così via: l'ordine si imposta in
[Impostazioni: Rig](../interface/settings-rig.md).

!!! tip "Niente altoparlanti a disposizione?"
    Scegli **AMBI** come algoritmo e **ambiX** come uscita (vedi
    [Uscita ambisonica](../workflows/ambisonic.md)): puoi ascoltare in cuffia
    con un decoder binaurale, o guardare il risultato con un visualizzatore di
    energia.

## Aggiornare

Scarica la nuova versione e sostituisci il vecchio **{{ plugin }}.vst3** (su
macOS esegui di nuovo il comando `xattr`). I tuoi progetti mantengono le loro
impostazioni: tutto è salvato dentro il progetto della DAW.
