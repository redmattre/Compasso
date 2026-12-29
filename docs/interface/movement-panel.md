# Movement panel

The right side of the window shows the movement type and its parameters.
The **Rate** row is shared; the rows below it change with the movement type.

!!! tip "Typing an exact value"
    **Double-click the number** next to any slider in this panel (Rate
    included) to type an exact value. **Enter** confirms, **Esc** cancels.
    Rate is typed in milliseconds.

## Choosing the movement type

The menu at the top of the panel (it reads **Perimetro**) chooses how the
sound moves when you press **Play**:

- **Perimetro**: a continuous rotation around the circle;
- **Aleatorio**: random jumps from point to point.

Choosing another movement type does not start it by itself; if the transport
is already playing, the new movement takes over at once.

All the values on this page are stored in [scenes](presets.md#scenes). Each movement
type also remembers its own parameters: switching from Perimetro to Aleatorio
and back brings back the values you had. **Rate** is the exception: it is one
value shared by all movement types.

## Rate

A double slider with a minimum and a maximum. Despite the name, both values
are **times**, not speeds: a larger value means a **slower** movement.

| Movement | What Rate means |
|---|---|
| **Perimetro** | The **time of one full turn**. Only one handle is used (the minimum is hidden). Default 1.0 s. |
| **Aleatorio** | The **waiting time between two random jumps**: each wait is drawn at random between the minimum and the maximum. Default 200 ms to 1.0 s. |

- Range up to 10 s (the shortest is 5 ms), with a finer scale at the short
  end.
- Drag a handle, or click the track to move the nearer one.
- In Aleatorio, **double-click** the track to join the two handles into one
  (a fixed waiting time) and again to separate them.
- The [speed multiplier](top-bar.md#speed-multiplier) in the top bar divides
  these times: at 2.00x everything happens twice as fast.

!!! note "Reading the value"
    The unit is written once, after the maximum: with 200 and 1000 ms the row
    reads `200–1.0 s`, which means *200 ms to 1.0 s*.

!!! warning
    Avoid setting Rate to 0: the movement stops working properly. Keep at
    least a few milliseconds.

## Perimetro

A rotation at constant speed around the circle. Inside a zone the sound turns
at the real angular speed; at a gap between zones it jumps to the next zone
and waits there until the rotation reaches it, so one turn always lasts the
**Rate** time. See [Rotations with Perimetro](../workflows/perimetro.md).

**Direction** — **Clk** (clockwise) or **AntiClk** (anticlockwise).
Default **AntiClk**. Changing it while playing reverses the rotation from where
it is, without jumps.

**Elevation** — the height of the rotation, 0 to 1, as a fraction of each
zone's height band: 0 = bottom of the band, 1 = top. Default 0, the bottom of
the band, which with the default zone is the horizon. Ignored while the
Elevation LFO is on.

**Tilt** — tilts the plane of the rotation around the front–back axis, from
−90° to 90° (default 0°). At 0° the sound turns horizontally; at 90° it
travels a vertical circle front – top – back – bottom; in between, an
inclined circle. The tilted circle is raised by the Elevation (or LFO)
height, and Tilt acts only while Perimetro is playing.

!!! tip "Tilt needs tall zones"
    A tilted circle crosses many heights. A zone whose height band is thin is
    only touched where the circle passes through that exact height. Give the
    zones a generous height band (or use sphere mode) when you use Tilt.

### Elevation LFO

A group that animates the height of the rotation. Click its title to open
it.

**Enable** — **Off** / **On** (default Off). When on, the height comes from
the LFO and the **Elevation** slider is ignored.

**LFO Freq** — speed of the LFO, 0 to 40 Hz (default 1 Hz). It is not
affected by the speed multiplier.

**LFO Wave** — the shape: **Sine**, **Tri** (triangle), **Up** (rising ramp),
**Down** (falling ramp), **Bin** (square: jumps between the bottom and the
Depth level).
Default **Sine**.

**LFO Depth** — how far it goes, 0 to 1 (default 0.5). The movement always
starts from the **bottom** of the band: at 0.5 the sound moves between the
bottom and the middle of the band, at 1 over the whole band.

## Aleatorio

Random jumps. At each step the plugin picks a zone, then a random point in
it, and moves the sound there with a [transfer](../concepts/how-it-works.md#jumps-and-the-two-voices);
then it waits (see **Rate**) and starts again. See
[Random movement with Aleatorio](../workflows/aleatorio.md).

**Smooth** — how long each transfer takes, as a percentage of the waiting
time just drawn, 0 to 100% (default 50%). At 0% the sound jumps; at 100% it
fades from one point to the next for the whole wait, so it is always moving
between two places.

!!! note
    While Aleatorio plays, Smooth replaces the **Interpolation Time** set in
    [Settings: Audio](settings-audio.md#interpolation-time).

**Lock on Speaker** — **Off** / **On** (default Off). When on, every random
point is moved onto the nearest active loudspeaker that lies inside the
current zone: the sound always comes from one speaker. If the current zone
contains no active speaker, the point is left where it is. Each move to a new
speaker is a jump, with its transfer.

**Mode** — how the point is chosen inside the zone:

- **Simple**: anywhere in the zone, at random. Two consecutive points can
  fall close to each other.
- **Distributed**: when the new point is in the same zone as the previous
  one, it cannot fall in the half of the zone (horizontally) centred on the
  previous point, so consecutive points are clearly apart. Height stays fully
  random.

### Zone Weights

A group with one number per zone (in the zone's colour): the **probability**
of each zone being chosen. Click its title to open it.

- Values from **0 to 12**, default **1** for every zone.
- Each zone is chosen in proportion to its weight. With weights 1 and 3,
  the second zone comes up three times as often as the first.
- A weight of **0** means that zone is never chosen by Aleatorio.
- If **all** weights are 0 the weighting is off (the title shows *off*):
  zones are then chosen in proportion to their **width**, so a wide zone comes
  up more often than a narrow one.
- With equal weights (the default), each zone has the same chance whatever its
  width.
- Weights of zones that are switched off are greyed out.
- Drag a number up or down to change it (++shift++ = finer), or click it and
  type.
