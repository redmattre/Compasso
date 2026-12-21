# Ambisonic output for an external decoder

With **ambiX** output the plugin does not produce speaker feeds: its outputs
carry the ambisonic signal, to be decoded by another plugin. Use it to:

- decode with a decoder you prefer (for example the IEM *AllRADecoder*);
- listen on headphones through a binaural decoder;
- record the scene as an ambisonic file and decode it later, on any rig.

## Set it up

1. In the top bar choose **AMBI**.
2. Open the settings, tab **Audio**, page **AMBI**, and set **Output** to
   **ambiX**.
3. Set **Max Order** to the order of what comes next. **6** is a good choice
   in this version: the 7th order needs all 64 outputs, and the 64th is
   silent for now (see [Known issues](../reference/known-issues.md)).
4. On the track, make room for the channels: (order + 1)² channels, that is
   49 for the 6th order, 64 for the 7th (in REAPER: **Route → Track channels**).
5. After the plugin, on the same track, insert your decoder and set its input
   order to the same Max Order and its input format to **ambiX** (ACN order,
   SN3D normalisation).

The sub is closed automatically in this mode (its controls are greyed out).

## How the controls behave here

**Spread** lowers the order continuously from Max Order (slider at 0) to 0
(slider at the end, omnidirectional). An external decoder does not know the
order is changing, so the **volume drops** as the order goes down; with the
internal decoder this is compensated, here it is not.

**Decay** works inside the signal: the directions the sound has passed
through remain in it and fade over the Decay time, so the decoder reproduces
the trail. It starts working from 20 ms. The omnidirectional channel (W) never
exceeds the level of the source; while the sound moves fast with a long
Decay, the decoded volume drops by a few dB (up to about 10 dB in extreme cases) and comes back when the sound
slows down.

**Speakers Attack** has no effect here.

## Checking the result

An energy visualiser after the plugin (for example IEM *EnergyVisualizer*,
set to the same order) shows where the sound is. Check that a sound placed on
the right of the circle appears on the right.

!!! note
    The visualiser samples the sphere at fixed points: with a very sharp
    source (Spread 0, 6th or 7th order) the spot may appear to change size
    slightly as it moves between those points. That comes from the
    visualiser, not from the signal.

## Recording

To record the ambisonic scene, record the track's channels (49 or 64) as a
multichannel file in your DAW. The file is in ambiX format and can be decoded
later on any rig, or binauralised.
