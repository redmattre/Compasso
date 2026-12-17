# Rendering, Spread and Decay

The renderer turns the position of the sound into signals for your
loudspeakers. You choose the algorithm with the button in the top bar
(**VBAP** or **AMBI**); for AMBI, the output type is chosen in
[Settings: Audio](../interface/settings-audio.md).

## The three algorithms

| | **VBAP** | **AMBI**, Output **Decoder** | **AMBI**, Output **ambiX** |
|---|---|---|---|
| What comes out | one signal per speaker | one signal per speaker | 64 ambisonic channels |
| How | panning between the nearest 2 or 3 speakers | 7th-order Ambisonics decoded on your rig (AllRAD) | the ambisonic signal itself: ACN order, SN3D normalisation, up to 7th order |
| Character | precise, the sound sits on the speakers | smoother and more even, less tied to single speakers | depends on the decoder you use afterwards |
| Use it for | most situations with a real rig | large or irregular rigs, even movement | external decoders, binaural, recording |

### VBAP

VBAP (*Vector Base Amplitude Panning*) places the sound between the
loudspeakers closest to its direction, with a constant total power.

- When the sound is **on the horizon** (less than 5° above or below it), the
  plugin pans **between two neighbouring speakers of the ring**, as in a
  classic 2D setup.
- Higher up it uses **triangles of three speakers** covering the dome.
- If the top of your rig has no speaker, the sound aimed straight up leans on
  the highest speakers instead of producing random gains.

### Ambisonics with the internal decoder

The sound is encoded in 7th-order Ambisonics and decoded onto your rig with an
AllRAD decoder computed from the speaker positions. The image is smoother and
the movement more even, especially on rigs with uneven spacing.

### ambiX output

The 64 outputs carry the ambisonic signal instead of speaker feeds: ACN
channel order, SN3D normalisation (the *ambiX* convention, used for example by
the IEM plug-in suite). Use it to decode with another plugin, to listen in
binaural, or to record a scene and decode it later. See
[Ambisonic output for an external decoder](../workflows/ambisonic.md).

!!! warning "Output 64"
    In this version the plugin's 64th output is always silent (a limitation of
    the tool the engine is built with, see [Known issues](../reference/known-issues.md)).
    In ambiX that is the last channel of the 7th order: up to the 6th order
    (49 channels) the signal is complete.

## Spread: how wide the source is

**Spread** is the slider in the top bar. It has no number: you read its value
from the shape drawn on the circle. It means two different things depending
on the algorithm, because the two families widen a sound in different ways.

**In VBAP** the sound is spread over a cap of directions around its position,
from 0° (a point) to **90°** of radius at the end of the slider. The total
level stays the same: widening redistributes the energy over more speakers,
it does not add any. On the horizon the widening happens along the ring only
(see the 2D case above), and the shape on the circle becomes an arc.

**In AMBI** Spread lowers the **ambisonic order**: lower orders give a wider,
blurrier image. At the end of the slider the order is 0: only the
omnidirectional component remains, and the sound has no direction at all.
The order changes continuously, through fractional values, without steps.

- With the internal **Decoder** the order goes from 7 down to 0, and the
  level is compensated: the volume stays the same at any Spread.
- With **ambiX** output the order goes from **Max Order** (a setting, 1 to 7)
  down to 0, and the level is **not** compensated: with an external decoder
  the volume drops as the order goes down.

Spread is remembered separately for each movement type and each algorithm.

<div class="grid" markdown>

![Spread 0](../assets/img/fp-point.png){ width="160" }
![VBAP, wide](../assets/img/fp-vbap-wide.png){ width="160" }
![VBAP on the horizon](../assets/img/fp-vbap-equator.png){ width="160" }
![AMBI, order 7](../assets/img/fp-ambi-order7.png){ width="160" }
![AMBI, low order](../assets/img/fp-ambi-order2.png){ width="160" }
![AMBI, order 0](../assets/img/fp-ambi-order0.png){ width="160" }

</div>

*From left to right: Spread 0 (a black dot); VBAP with a wide Spread; the same
on the horizon, where VBAP widens along the ring only; AMBI at order 7, at a
low order, and at order 0, where the whole sphere is evenly tinted. When the
black dot fades out, a small grey dot marks the exact position (and is where
you grab the sound).*

## Decay: how long the sound lingers

**Decay** is the value next to Spread (it reads **5ms** by default, up to
5 s). When the sound leaves a direction, Decay decides how long that direction
keeps sounding.

**In VBAP and with the AMBI Decoder** Decay is the **release time of each
loudspeaker**: when the sound moves on, the speakers it leaves fade out over
the Decay time instead of switching off. With a few speakers in a dry room,
a short Decay already turns the "switching" from speaker to speaker into a
smooth movement; long values leave a trail behind the sound. The opposite
time, how fast a speaker comes in, is **Speakers Attack** in Settings
(5 ms by default).
The plugin keeps the overall level under control: the trail does not make
the sound louder.

**With ambiX output** there are no speakers to keep on, so Decay works inside
the ambisonic signal: the directions the sound has passed through stay in the
signal and fade out over the Decay time. Any decoder downstream reproduces the
trail. This "harmonic decay" is active from 20 ms upwards; below that, the
output is the plain encoding. The omnidirectional channel (W) is kept exactly
at the level of the source, so it never clips; in exchange, while the sound
moves fast with a long Decay, the decoded volume drops by a few dB (up to about 10 dB in extreme cases), because
the same energy is spread over many directions. It comes back as soon as the
sound slows down or stops.

![Decay trail](../assets/img/fp-trail.png){ width="200" align="right" }

On the circle, Decay is drawn as a halo that follows the sound and fades over
the same time, whatever the algorithm.

## Stereo sources

The plugin has a stereo input. The **stereo mode** button (top-left corner of
the circle) decides what to do with the two channels:

| Mode | What happens |
|---|---|
| **Single (mono sum)** | Left and right are summed and played at one point. |
| **Stereo small** | Left and right are two points side by side, as far apart as the closest pair of active speakers on the ring. The pair turns around its centre. |
| **Stereo large** | The same, with a wide opening, about 90° (the multiple of the speaker spacing closest to 90°). |
| **Double mirrored** | The right channel is the mirror image of the left one across the front–back axis: when the left goes right, the right goes left. At the front and at the back the two meet. |
| **Double opposite** | The right channel is always on the opposite side (180° away). |

In the stereo modes each channel is played at −3 dB, which is correct for two
different signals; if left and right are identical, they add up and sound
3 dB louder than in **Single**. In the stereo modes a small grey dot marks the
centre of the pair: that is where you grab it.

**Stereo Sphere Mode** (Settings, Audio, General) only affects **Double
mirrored** and **Double opposite**: when on, the right channel also goes to the
opposite *height* (below the horizon when the left is above). Use it only with
a full sphere of speakers; on a dome leave it off.

![Stereo](../assets/img/fp-stereo.png){ width="200" }

## The sub send

Independently of the algorithm, the plugin can send the sound to one extra
output for a subwoofer: the **SUB** level in the top bar and the
**Sub Channel** setting. Two things to know:

- the send is a **full-band copy** of the input (left and right summed): the
  plugin does no low-pass filtering, do it after the plugin or in the
  subwoofer;
- it is **added** to whatever the renderer puts on that output: choose an
  output that has no speaker in the rig.

With **ambiX** output the sub is closed automatically, because there all
64 outputs are ambisonic channels.

## Which control acts where

| Control | VBAP | AMBI Decoder | AMBI ambiX |
|---|---|---|---|
| **Spread** | width in degrees | order 7 → 0, compensated | order Max Order → 0, not compensated |
| **Decay** | speaker release | speaker release | harmonic decay (≥ 20 ms) |
| **Speakers Attack** | yes | yes | no |
| **Max Order** | no | no | yes |
| Stereo mode | yes | yes | yes |
| **SUB** / **Sub Channel** | yes | yes | closed |
