# Rotations with Perimetro

**Perimetro** turns the sound around the listener at constant speed. With
zones, the same rotation becomes a set of arcs; with Tilt and the LFO it
leaves the horizontal plane.

## A simple rotation

1. Choose **Perimetro** in the top bar.
2. Set **Rate** to the time of one full turn: 4 s gives a slow rotation,
   250 ms a fast one.
3. Choose the **Direction**: **Clk** clockwise, **AntiClk** anticlockwise.
4. Press **Play**.

The **speed multiplier** (1.00x) speeds the rotation up or slows it down
without touching Rate: useful to perform a change of speed live.

## Arcs instead of a full circle

Create two or more zones with gaps between them (see
[The circle](../interface/circle.md#zones)). The rotation keeps its speed:
inside a zone the sound moves continuously; at a gap it **jumps** to the start
of the next zone and waits there until the rotation reaches it. The jump is a
crossfade that lasts as long as the rotation would take to cross the gap, so
a wide gap gives a long, soft transfer and a narrow one a quick change.

One turn always lasts the Rate time, gaps included: while the rotation goes
through a gap, the sound is already waiting at the start of the next zone.

## Height

- **Elevation** (0 to 1) raises the rotation inside the zones' height band:
  0 = bottom of the band, 1 = top. With the default zone (0° to 90°), 0.5
  means a ring at 45°.
- Each zone has its own band, so a rotation through two zones with
  different bands changes height when it passes from one to the other.

## Tilt: rotating on an inclined plane

**Tilt** inclines the circle around the front–back axis. At 90° the sound
goes front, up, back, down: a vertical loop.

For Tilt to work the zones must have room in height: make their band wide
(0° to 90°) and, if your rig has speakers below ear height, switch them to
**sphere** (−90° to 90°). A zone with a thin band is only crossed at two
points.

## Height animation: the Elevation LFO

Open **Elevation LFO**, set **Enable** to **On**:

- **LFO Freq** sets the speed of the height movement (independent of Rate);
- **LFO Wave**: **Sine** for a smooth up and down, **Up** or **Down** for a
  spiral that restarts from the bottom or the top, **Bin** to jump between
  two heights;
- **LFO Depth** sets how high it goes, always starting from the bottom of the
  band.

Combined with a slow rotation, a slow sine on the height gives a spiral.

## Ideas

- Three narrow zones at 0°, 120° and 240° with **Rate** around 1 s: the
  rotation becomes a rhythmic jump between three points, with crossfades
  as long as the gaps.
- A short frontal arc and a short rear arc: the sound sweeps the front, jumps
  behind, sweeps the back.
- Long **Decay** with a fast rotation: the sound leaves a trail around the
  room.
