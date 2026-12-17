# Più istanze

Un brano di solito ha più suoni che si muovono insieme: un'istanza del plugin
per traccia. Suonano tutte sullo stesso impianto, e impostarlo in ciascuna
sarebbe noioso. A questo serve la condivisione.

## Condividere l'impianto

Con la scheda **Rig** su **global** (la partenza), tutte le istanze sul
computer hanno lo stesso impianto:

1. Imposta l'impianto in un'istanza (o caricalo da un file).
2. Inserisci il plugin su altre tracce: le nuove istanze prendono l'impianto
   condiviso entro circa un secondo.
3. Ogni modifica all'impianto, in qualunque istanza, arriva a tutte le altre,
   anche a quelle con la finestra chiusa.

Lo stesso vale per la scheda **Audio**: attacco, soglie, tempi di travaso,
canale del sub e così via.

## Tenere separata un'istanza

Porta l'interruttore in fondo alla scheda Rig (o Audio) su **stray**:
quell'istanza tiene le sue impostazioni e smette di ricevere quelle delle
altre. Riportandola su **global** adotta di nuovo le impostazioni condivise
(non impone le sue).

## Parti diverse dell'impianto per suoni diversi

Il subset **non** è condiviso: ogni istanza sceglie il suo nella barra
superiore. Così con un solo impianto condiviso puoi avere un suono sull'anello
basso (subset B) e un altro sulla cupola (subset C). Vedi
[Configurare l'impianto](rig.md#subset).

## Cosa tiene per sé ogni istanza

Tipo di movimento e suoi parametri, zone, preset, Spread, Decay, livello SUB,
algoritmo e modalità stereo: ogni suono ha la sua scena.

## Quando non funziona

- Controlla la scheda **Network** di ogni istanza: **Instance Sync** deve
  essere su **On**, e la riga di stato dovrebbe contare le altre istanze.
- Tutte le istanze devono usare la stessa **Base Port** (si seguono da sole
  quando la cambi in una).
- La condivisione funziona solo fra istanze sullo **stesso computer**.
- Un'istanza la cui finestra non è mai stata aperta, in un progetto dove
  nessuno ha ancora modificato l'impianto, suona sull'impianto predefinito del
  motore, non sull'esempio di 12 altoparlanti mostrato dall'interfaccia. Apri
  una volta la sua finestra, o modifica l'impianto in una qualunque istanza.

Vedi [Impostazioni: Network](../interface/settings-network.md) per i dettagli.
