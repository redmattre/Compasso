# Elenco dei parametri

Questa pagina elenca i parametri del motore audio, quelli che la DAW vede e
può automatizzare, con il controllo che li imposta nell'interfaccia. Gli
intervalli sono nelle unità del motore, che non sempre sono quelle mostrate
nell'interfaccia (per esempio lo Spread è 0–100% nell'interfaccia e 0–90° qui).

La DAW può mostrare i nomi abbreviati (per esempio solo `velMax`); le tabelle
usano il nome interno completo.

## Automazione: cosa sapere

- **Tutti** i parametri del motore sono visibili alla DAW, comprese le 192
  coordinate degli altoparlanti e le maschere dei subset. Non automatizzare
  quelli: cambia l'impianto dall'interfaccia.
- Mentre la finestra del plugin è **aperta**, l'automazione cambia il suono ma
  i controlli nella finestra non si muovono.
- Quando **riapri** la finestra, l'interfaccia manda di nuovo i valori che
  ricorda. Se nel frattempo l'automazione ha spostato un parametro, vince il
  valore dell'interfaccia finché l'automazione non lo riscrive.
- I parametri di un tipo di movimento vengono mandati dall'interfaccia solo
  mentre quel tipo di movimento è scelto.

I parametri adatti all'automazione sono segnati con ★.

## Movimento

| Nome interno | Interfaccia | Intervallo | Note |
|---|---|---|---|
| `perimetro/active` | **Play** con Perimetro | off / on | lo imposta il trasporto |
| `perimetro/velMax` ★ | **Rate** (Perimetro) | 0–10 000 ms | tempo di un giro; evita 0 |
| `perimetro/direction` ★ | **Direction** | 0 = Clk, 1 = AntiClk | |
| `perimetro/perimetralElevation` ★ | **Elevation** | 0–1 | frazione della fascia di altezza della zona |
| `perimetro/heightMod` | **Elevation LFO → Enable** | 0 / 1 | |
| `perimetro/lfo/lfoFrequency` ★ | **LFO Freq** | 0–40 Hz | |
| `perimetro/lfo/lfoWave` | **LFO Wave** | 0 Sine, 1 Tri, 2 Up, 3 Down, 4 Bin | |
| `perimetro/lfo/lfoDepth` ★ | **LFO Depth** | 0–1 | |
| `aleatorio/active` | **Play** con Aleatorio | off / on | lo imposta il trasporto |
| `aleatorio/velMin` ★ | **Rate** minimo (Aleatorio) | 0–10 000 ms | attesa più breve fra due salti |
| `aleatorio/velMax` ★ | **Rate** massimo (Aleatorio) | 0–10 000 ms | attesa più lunga fra due salti |
| `aleatorio/smooth` ★ | **Smooth** | 0–1 | nell'interfaccia 0–100% |
| `scalespeed` ★ | moltiplicatore di velocità **1.00x** | 0.1–10 | |
| `testine/testinaA` ★ | testina **A** | 0–1 | posizione lungo le zone; solo quando nessun movimento suona |
| `testine/testinaH` ★ | testina **H** | 0–1 | altezza dentro la fascia della zona; solo quando nessun movimento suona |

## Zone

| Nome interno | Interfaccia | Intervallo | Note |
|---|---|---|---|
| `test_zones/z1min` … `z8min` | lato sinistro della zona 1…8 | 0–360° | una zona è spenta quando min e max valgono entrambi 0 |
| `test_zones/z1max` … `z8max` | lato destro | 0–360° | |
| `test_zones/z1elmin` … `z8elmin` | fondo della fascia di altezza | −90–90° | |
| `test_zones/z1elmax` … `z8elmax` | cima della fascia di altezza | −90–90° | |
| `test_zones/z1wgt` … `z8wgt` ★ | **Zone Weights** (Aleatorio) | 0–12 | |
| `test_zones/rndmode` | **Mode** (Aleatorio) | 1 Simple, 2 Distributed | |
| `test_zones/lockspk` | **Lock on Speaker** | 0–1 | l'interfaccia usa 0 o 1; i valori intermedi danno un'attrazione parziale verso gli altoparlanti |
| `test_zones/tilt` ★ | **Tilt** (Perimetro) | −90–90° | |
| `test_zones/thrdeg` | **Jump Threshold** | 0.001–360° | |
| `test_zones/rndon`, `test_zones/sweepmode` | — | 0 / 1 | impostati in automatico dal tipo di movimento: non toccarli |
| `test_zones/swapon` | — | 0 / 1 | 0 disattiva la dissolvenza fra le voci sui salti; non è nell'interfaccia |

## Rendering

| Nome interno | Interfaccia | Intervallo | Note |
|---|---|---|---|
| `renderer/algo` | algoritmo e **Output** | 1 VBAP, 2 ambiX, 3 decoder ambisonico | gli altri valori danno silenzio |
| `renderer/spread` ★ | **Spread** (VBAP) | 0–90° | nell'interfaccia 0–100% |
| `renderer/hoaord` ★ | **Spread** (AMBI) e **Max Order** | 0–7 | ordine ambisonico, ammessi i valori frazionari |
| `renderer/spkDecay` ★ | **Decay** | 0.05–5000 ms | |
| `renderer/spkAtk` | **Speakers Attack** | 0.05–10 000 ms | |
| `renderer/stmode` | modalità stereo | 0 Single, 1 Stereo small, 2 Stereo large, 3 Double mirrored, 4 Double opposite | |
| `renderer/sphmode` | **Stereo Sphere Mode** | 0 / 1 | |
| `renderer/inphase` | — | 0 max-rE, 1 in-phase | pesatura del decoder, solo decoder interno; non è nell'interfaccia |
| `renderer/reach`, `renderer/shape`, `renderer/driftdeg` | — | | una scia angolare per VBAP e decoder, sperimentale, spenta di partenza (reach = 0); non è nell'interfaccia |

## Travasi e sub

| Nome interno | Interfaccia | Intervallo | Note |
|---|---|---|---|
| `interp/msTrasferimento` | **Interpolation Time** | 0–10 000 ms | sovrascritto da Perimetro e Aleatorio (vedi [Problemi noti](known-issues.md)) |
| `interp/factorTrasferimento` | **Interpolation Factor** | 1–4 | contano solo i valori interi |
| `sub/sub_send` ★ | **SUB** | 0–2 (guadagno lineare) | nell'interfaccia da −inf a +6 dB |
| `sub/sub_chan` | **Sub Channel** | 0–64 | 0 = spento |
| `setstepdeg` | — | 1–45° | smussatura dei piccoli movimenti a mano; non è nell'interfaccia |

## Impianto (non automatizzare)

| Nome interno | Cos'è |
|---|---|
| `spk_parameters/spk0_az` … `spk63_az`, `_el`, `_d` | posizione di ogni altoparlante; spk0 = uscita 1 |
| `subset_params/grp_spk0` … `grp_spk63` | i subset di ogni altoparlante (una maschera di bit) |
| `subset_params/tag1_on` … `tag16_on` | quali subset sono attivi (il selettore della barra superiore) |

I parametri dei tipi di movimento che non fanno parte di questa versione
(`segmento/*`, `traversa/*`) sono presenti nel motore ma non raggiungibili
dall'interfaccia.
