# Settings: Audio

The **Audio** tab holds the less frequent audio settings. The list on the
left has three pages: **VBAP**, **AMBI** and **Generali** (general). Choosing
a page only shows its settings: it does **not** change the algorithm in use,
which is chosen in the top bar.

All the values here are saved with the project, are not part of scenes or
presets, and are shared between instances when the tab is set to **global**
(see [Settings: Network](settings-network.md)).

## VBAP

### Speakers Attack

How fast a loudspeaker comes in when the sound arrives, in milliseconds
(0.05 to 10 000, default **5**). It is the time a speaker takes to go from
silent to full level. Short values give a clean, click-free onset; long
values make the speakers fade in as the sound moves. Its counterpart, how
fast a speaker fades out, is **Decay** in the top bar.

Despite its place under VBAP, it applies to **both** speaker algorithms: VBAP
and AMBI with the internal decoder. It has no effect with ambiX output.

## AMBI

### Max Order

The highest ambisonic order, 1 to 7 (default **7**), used **with ambiX
output**: there, **Spread** brings the order continuously from Max Order (at
0) down to 0 (at the end of the slider). Set it to the order of the decoder or
the bus that comes after the plugin. With the internal decoder it has no
effect: the order always starts from 7.

### Output

- **Decoder** (default): Ambisonics decoded by the plugin onto your rig. The
  outputs are speaker feeds.
- **ambiX**: the outputs carry the ambisonic signal (ACN order, SN3D
  normalisation): (order + 1)² channels, 64 at the 7th order. The sub is
  closed and its controls are greyed out.

See [Ambisonic output for an external decoder](../workflows/ambisonic.md).

The three lines of text under these controls summarise the same points.

## Generali

### Jump Threshold

When the position changes by more than this angle from one instant to the
next, the plugin treats it as a **jump** and makes a
[transfer](../concepts/how-it-works.md#jumps-and-the-two-voices) (crossfade
between the two voices) instead of moving the sound across. 0 to 360°,
default **30°**.

Continuous movements never reach it, however fast. It matters for hand
movements and for the jump of Perimetro across gaps. With Aleatorio every new
random point is a transfer anyway, whatever the threshold. At 360° nothing is
ever a jump.

### Interpolation Time

How long a transfer lasts, in milliseconds (0 to 10 000, default **100**):
the time the incoming voice takes to fade in. It is used for jumps made by
hand. The movement types set it themselves while they play: Perimetro uses
the time the rotation needs to cross the gap, Aleatorio uses its **Smooth**
parameter.

### Preset Interpolation Time

Meant for the morph between [scenes](presets.md#scenes). Not connected yet:
the morph currently always lasts 800 ms.

### Interpolation Factor

Makes the fade-out of the outgoing voice longer than the fade-in of the new
one: fade-out time = **Interpolation Time × factor**. 1 to 4, default
**1.00x** (symmetric). Above 1 the old position lingers like a ghost while the
new one appears.

!!! note
    In this version only whole values take effect (1, 2, 3, 4): for example
    1.5 behaves like 1.

### Sub Channel

The output that carries the sub send, 0 to 64 (default **0** = off). The
send is added to whatever the renderer puts on that output, so choose an
output with no speaker. Its level is **SUB** in the top bar. Greyed out with
ambiX output.

### Stereo Sphere Mode

**Off** / **On** (default Off). Only for the stereo modes **Double mirrored**
and **Double opposite**: when on, the right channel also goes to the opposite
height. Keep it off on a dome or a hemisphere, otherwise the right channel is
sent below the floor. See [Stereo sources](../concepts/rendering.md#stereo-sources).

## global / stray

At the bottom of the tab: **global** keeps all these settings identical in
every instance on this computer; **stray** makes this instance independent.
Default **global**.
