# Zones and readheads

## What a zone is

A zone is the part of the sphere where the sound is allowed to be. It has:

- an **azimuth range**, from a left edge to a right edge, read clockwise.
  It can cross the front (for example from 300° to 40°) and can be as wide as
  the whole circle;
- a **height band**, from a minimum to a maximum elevation. In
  **hemisphere** mode the band goes from 0° (horizon) to 90° (top); in
  **sphere** mode it can also go below the horizon, down to −90°.

There are **8 zone slots**, each with a fixed colour (red, purple, blue, teal,
green, yellow-green, yellow, orange). A zone is either on or off. When the
plugin starts, zone 1 is on and covers the whole circle from 0° to 90°.

![Three zones seen from above and in the 3D view](../assets/img/circle-zones-2d.png){ width="300" }
![Three zones seen from above and in the 3D view](../assets/img/circle-zones-3d.png){ width="300" }

*Three zones: red covers the front from the horizon to the top, blue a
side area close to the horizon (0–40°), purple an area that starts high
(30–90°). On the left the view from above, on the right the 3D view. The
grey shapes are the loudspeakers.*

Two zones may share the same azimuths if their height bands do not overlap:
this is how you **stack** zones, for example a low ring and a high ring. Two
zones may never overlap in both azimuth and height; the interface stops any
edit that would make them overlap.

## How movement runs through the zones

The movement types produce a position along the zones, not a direction. The
zones are read **one after the other**, as if they were laid end to end, and
each one takes a share of the path proportional to its width. The **gaps
between them are not part of the path**: the sound jumps across them. A jump
larger than the **Jump Threshold** (30° by default) becomes a
[transfer](how-it-works.md#jumps-and-the-two-voices); a smaller one is
instantaneous.

- With **Aleatorio** every point of the active zones can be drawn. By default
  each zone has the same chance of being picked, whatever its width; the
  **Zone Weights** change that (see [Movement panel](../interface/movement-panel.md#aleatorio)).
- With **Perimetro** the sound turns at constant speed around the **full
  circle**. When it reaches a gap, it jumps straight to the beginning of the
  next zone and waits there until the rotation catches up: one turn always
  lasts the time you set, gaps included.

Height works the same way in every zone: 0 means the bottom of the
band, 1 the top. Keep in mind that the same height setting therefore gives different elevations
in zones with different bands.

## The readheads

When no movement is playing, you place the sound by hand with two
**readheads**:

- **A**, the horizontal slider under the circle, moves the sound **along the
  zones**, from the beginning of the first to the end of the last (the gaps
  are skipped, as above). The engine chains the zones **in order of their
  number** (zone 1, then 2…): keep the numbers in clockwise order, see
  [Known issues](../reference/known-issues.md);
- **H**, the vertical slider next to the circle, sets the **height inside the
  band** of the current zone (bottom = 0, top = 1). Its 0°/90° labels are only
  a reminder of the two ends; the actual elevation depends on the zone.

Dragging the sound on the circle moves both readheads at once.

When a movement is playing, the readheads follow it and **the movement has
priority**: dragging the dot does not move the sound until you stop the
transport (see [Known issues](../reference/known-issues.md)).

## Position and speakers

Sound Object position (Readheads) and Zones describe geometrical abstractions of the sphere, never referred to loudspeakers: the same zones and positions work on any rig (of course the definition of the rig depends on the number and density of loudspeakers).

 Still there are two exeptions that connect them to the speakers:

- **Lock on Speaker** (works only in Aleatorio paradigm) pulls every random point onto the nearest speaker that lies inside the current zone;
- the **subset** selected decides which group of speakers is considered by the rendering algo, and
  therefore what a zone actually sounds like. Elsewhere a zone over an area
  with no active speakers is reproduced by the nearest ones, but **in VBAP a
  sound on the horizon (within 5°) uses only the speakers of the ring**: if
  the subset has no speakers there (a dome-only subset, for instance) the
  sound could go silent.
