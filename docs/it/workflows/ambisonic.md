# Uscita ambisonica per un decoder esterno

Con l'uscita **ambiX** il plugin non produce segnali per gli altoparlanti: le
sue uscite portano il segnale ambisonico, da decodificare con un altro plugin.
Serve per:

- decodificare con un decoder che preferisci (per esempio *AllRADecoder* della
  suite IEM);
- ascoltare in cuffia con un decoder binaurale;
- registrare la scena come file ambisonico e decodificarla più tardi, su
  qualunque impianto.

## Impostarla

1. Nella barra superiore scegli **AMBI**.
2. Apri le impostazioni, scheda **Audio**, pagina **AMBI**, e porta **Output**
   su **ambiX**.
3. Imposta **Max Order** all'ordine di ciò che viene dopo. **6** è una buona
   scelta in questa versione: il 7° ordine richiede tutte le 64 uscite, e per
   ora la 64ª è muta (vedi [Problemi noti](../reference/known-issues.md)).
4. Sulla traccia, fai posto ai canali: (ordine + 1)² canali, cioè 49 per il 6°
   ordine, 64 per il 7° (in REAPER: **Route → Track channels**).
5. Dopo il plugin, sulla stessa traccia, inserisci il decoder e imposta il suo
   ordine d'ingresso allo stesso Max Order e il formato d'ingresso su
   **ambiX** (ordine ACN, normalizzazione SN3D).

In questa modalità il sub si chiude da solo (i suoi controlli diventano
grigi).

## Come si comportano i controlli

Lo **Spread** abbassa l'ordine in modo continuo da Max Order (cursore a 0) a 0
(cursore a fondo corsa, omnidirezionale). Un decoder esterno non sa che
l'ordine sta cambiando, quindi il **volume cala** man mano che l'ordine
scende; con il decoder interno questo è compensato, qui no.

Il **Decay** agisce dentro il segnale: le direzioni attraversate dal suono vi
restano e sfumano nel tempo di Decay, così il decoder riproduce la scia. Entra
in funzione da 20 ms. Il canale omnidirezionale (W) non supera mai il livello
della sorgente; quando il suono si muove veloce con un Decay lungo, il volume
decodificato cala di qualche dB (fino a una decina nei casi estremi) e torna quando il suono rallenta.

**Speakers Attack** qui non ha effetto.

## Controllare il risultato

Un visualizzatore di energia dopo il plugin (per esempio *EnergyVisualizer*
della suite IEM, impostato allo stesso ordine) mostra dov'è il suono.
Controlla che un suono messo a destra nel cerchio compaia a destra.

!!! note
    Il visualizzatore campiona la sfera in punti fissi: con una sorgente molto
    netta (Spread 0, 6° o 7° ordine) la macchia può sembrare cambiare un po' di
    grandezza mentre si muove fra quei punti. Dipende dal visualizzatore, non
    dal segnale.

## Registrare

Per registrare la scena ambisonica, registra i canali della traccia (49 o 64)
come file multicanale nella DAW. Il file è in formato ambiX e può essere
decodificato in seguito su qualunque impianto, o reso in binaurale.
