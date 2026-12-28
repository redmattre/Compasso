# Parameter list

This page lists the parameters of the audio engine, the ones your DAW sees
and can automate, with the control that sets them in the interface. Ranges
are in the engine's units, which are not always those shown in the
interface (for example Spread is 0–100% in the interface and 0–90° here).

The DAW may show the names shortened (for example only `velMax`); the tables
use the full internal name.

## Automation: what to know

- **Every** engine parameter is visible to the DAW, including the 192 speaker
  coordinates and the subset masks. Do not automate those: change the rig
  in the interface.
- While the plugin window is **open**, the controls follow the automation
  (top bar, Rate, the Perimetro and Aleatorio panels and the Audio
  settings). Algorithm, stereo mode and zones do not follow it yet.
- When you **reopen** the window, those controls show the values the
  automation left, instead of sending back old ones.
- To **write** automation from the interface, set the lane to Touch, Latch or
  Write and move the control: the DAW records the whole gesture. This also
  works with the readheads A and H, to record a movement by hand.
- Parameters that belong to a movement type are sent by the interface only
  while that movement type is selected.

The parameters that are good candidates for automation are marked ★.

## Movement

| Internal name | Interface | Range | Notes |
|---|---|---|---|
| `perimetro/active` | **Play** with Perimetro | off / on | set by the transport |
| `perimetro/velMax` ★ | **Rate** (Perimetro) | 0–10 000 ms | time of one turn; avoid 0 |
| `perimetro/direction` ★ | **Direction** | 0 = Clk, 1 = AntiClk | |
| `perimetralElevation` ★ | **Elevation** | 0–1 | fraction of the zone's height band |
| `perimetro/heightMod` | **Elevation LFO → Enable** | 0 / 1 | |
| `perimetro/lfo/lfoFrequency` ★ | **LFO Freq** | 0–40 Hz | |
| `perimetro/lfo/lfoWave` | **LFO Wave** | 0 Sine, 1 Tri, 2 Up, 3 Down, 4 Bin | |
| `perimetro/lfo/lfoDepth` ★ | **LFO Depth** | 0–1 | |
| `aleatorio/active` | **Play** with Aleatorio | off / on | set by the transport |
| `aleatorio/velMin` ★ | **Rate** minimum (Aleatorio) | 0–10 000 ms | shortest wait between jumps |
| `aleatorio/velMax` ★ | **Rate** maximum (Aleatorio) | 0–10 000 ms | longest wait between jumps |
| `aleatorio/smooth` ★ | **Smooth** | 0–1 | interface 0–100% |
| `scalespeed` ★ | speed multiplier **1.00x** | 0.1–10 | |
| `testine/testinaA` ★ | readhead **A** | 0–1 | position along the zones; only when no movement plays |
| `testine/testinaH` ★ | readhead **H** | 0–1 | height inside the zone's band; only when no movement plays |

## Zones

| Internal name | Interface | Range | Notes |
|---|---|---|---|
| `test_zones/z1min` … `z8min` | left edge of zone 1…8 | 0–360° | a zone is off when min and max are both 0 |
| `test_zones/z1max` … `z8max` | right edge | 0–360° | |
| `test_zones/z1elmin` … `z8elmin` | bottom of the height band | −90–90° | |
| `test_zones/z1elmax` … `z8elmax` | top of the height band | −90–90° | |
| `test_zones/z1wgt` … `z8wgt` ★ | **Zone Weights** (Aleatorio) | 0–12 | |
| `test_zones/rndmode` | **Mode** (Aleatorio) | 1 Simple, 2 Distributed | |
| `test_zones/lockspk` | **Lock on Speaker** | 0–1 | the interface uses 0 or 1; values in between give a partial pull towards the speakers |
| `test_zones/tilt` ★ | **Tilt** (Perimetro) | −90–90° | |
| `test_zones/thrdeg` | **Jump Threshold** | 0.001–360° | |
| `test_zones/rndon`, `test_zones/sweepmode` | — | 0 / 1 | set automatically by the movement type: do not touch |
| `test_zones/swapon` | — | 0 / 1 | 0 disables the crossfade between voices on jumps; not in the interface |

## Rendering

| Internal name | Interface | Range | Notes |
|---|---|---|---|
| `renderer/algo` | algorithm and **Output** | 1 VBAP, 2 ambiX, 3 Ambisonic decoder | other values give silence |
| `renderer/spread` ★ | **Spread** (VBAP) | 0–90° | interface 0–100% |
| `renderer/hoaord` ★ | **Spread** (AMBI) and **Max Order** | 0–7 | ambisonic order, fractional values allowed |
| `renderer/spkDecay` ★ | **Decay** | 0.05–5000 ms | |
| `renderer/spkAtk` | **Speakers Attack** | 0.05–10 000 ms | |
| `renderer/stmode` | stereo mode | 0 Single, 1 Stereo small, 2 Stereo large, 3 Double mirrored, 4 Double opposite | |
| `renderer/sphmode` | **Stereo Sphere Mode** | 0 / 1 | |
| `renderer/inphase` | — | 0 max-rE, 1 in-phase | decoder weighting, internal decoder only; not in the interface |
| `renderer/reach`, `renderer/shape`, `renderer/driftdeg` | — | | an angular trail for VBAP and the decoder, experimental, off by default (reach = 0); not in the interface |

## Transfers and sub

| Internal name | Interface | Range | Notes |
|---|---|---|---|
| `interp/msTrasferimento` | **Interpolation Time** | 0–10 000 ms | overwritten by Perimetro and Aleatorio (see [Known issues](known-issues.md)) |
| `interp/factorTrasferimento` | **Interpolation Factor** | 1–4 | only whole values take effect |
| `sub/sub_send` ★ | **SUB** | 0–2 (linear gain) | interface −inf to +6 dB |
| `sub/sub_chan` | **Sub Channel** | 0–64 | 0 = off |
| `setstepdeg` | — | 1–45° | smoothing of small hand movements; not in the interface |

## Rig (do not automate)

| Internal name | What it is |
|---|---|
| `spk_parameters/spk0_az` … `spk63_az`, `_el`, `_d` | position of each speaker; spk0 = output 1 |
| `subset_params/grp_spk0` … `grp_spk63` | the subsets of each speaker (a bit mask) |
| `subset_params/tag1_on` … `tag16_on` | which subsets are active (the selector in the top bar) |

Parameters of movement types that are not in this version (`segmento/*`,
`traversa/*`) are present in the engine but not reachable from the
interface.
