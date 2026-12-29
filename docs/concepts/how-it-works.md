# How it works

This page explains the basic ideas the whole plugin is built on. Once they are
clear, every control should have a more obvious place.

![Signal and control flow](../assets/img/signal-flow.svg)

## The sound object

The plugin moves **one sound object**: the audio on the track (its stereo
input). Its position is a direction on a sphere around the ideal listener:

- **azimuth**: 0° is the front, values grow **clockwise** (90° = right,
  180° = behind, 270° or −90° = left);
- **elevation**: 0° is the horizon, 90° is straight up, negative values are
  below the horizon.

Distance is not part of the movement: the sound always sits on the surface of
the sphere, and your speakers render it from there.

## Movement: who decides where the sound goes

At any moment, the position comes from one of two places.

**A movement type** (the code calls them *paradigms*), chosen at the top of
the panel on the right and started with **Play**:

| Movement | What it does |
|---|---|
| **Perimetro** | A continuous rotation at constant speed around the circle. Optionally tilted, and with its height animated by an LFO. |
| **Aleatorio** | Random jumps from point to point, with a random waiting time between them. Each zone can have its own probability. |

![Rig Tab in Settings](../assets/img/paradigma.png)

**The readheads**, when the transport is stopped. There are two of them,
**A** (azimuth) and **H** (height): you move them by dragging the sound on
the circle or with their two sliders. When a movement is playing, the
readheads follow it; when you stop, they take over from the last position and
you can carry on by hand from there (in a few cases the sound may jump at
that moment, see [Known issues](../reference/known-issues.md)).

![Rig Tab in Settings](../assets/img/readheads.png)

## Zones: where the sound may go

Movement never happens on the whole sphere at once, but inside **zones**. A
zone is a slice of the sphere: a range of azimuths (from a left edge to a
right edge) and a band of heights (from a minimum to a maximum elevation).
There are up to 8, each with its own colour, 
and they cannot overlap.

The movement types do not "know" about directions: they produce a position
from 0 to 1 along the zones, and the zones turn it into a real direction.
That is why the same rotation becomes a full circle with one zone or two short
arcs with two zones. Details: [Zones and readheads](zones.md).

![Rig Tab in Settings](../assets/img/zone.png)

## Jumps and the two voices

When the sound has to **jump**, for example across a gap between two zones or
to a new random point of the sphere, usually 
the sound panners behaviour choice consists in smoothing out the position change or 
cut abruptely. This results in a movement that
can't be considered a "transfer" between two
points in the sphere. {{ product }} has implemented a **two voices** system
that always runs in parallel, A and B. When a jump happens:

1. the voice that was playing freezes where it was;
2. the other voice appears at the new position;
3. the two **crossfade**: one fades out while the other fades in.

This exchange is called a **transfer**. On the circle you see it as one dot
shrinking while another grows. How long it takes depends on the movement
(Perimetro uses the time the rotation would have needed to cross the gap,
Aleatorio uses its **Smooth** parameter) and, for hand movements, on the
**Interpolation Time** setting. What counts as a jump is set by **Jump
Threshold**: smaller jumps are instantaneous. Both are in [Settings: Audio](../interface/settings-audio.md).

## Rendering: from a direction to the speakers

The **renderer** turns the position of the two voices into signals on the
64 outputs. You choose how in the top bar:

- **VBAP**: the sound is panned between the two or three loudspeakers closest
  to its direction. The least amount of speakers active at the same time to
  represent a position. The feeling is closer
  to hearing the single speaker activating.
- **AMBI** with the internal **Decoder**: the sound is encoded in 7th-order
  Ambisonics and decoded onto your rig. The math representation of the sound object resembles more an area on the periphonic sphere, resulting in a more diffused sense
  of localization.
- **AMBI** with **ambiX** output: the 64 outputs carry the ambisonic signal
  itself, to be decoded elsewhere (another plugin, a binaural decoder, a
  recording).

Two macro controls shape the result in every algorithm: **Spread**, how wide
the source is, and **Decay**, how long it lingers where it has been. See
[Rendering, Spread and Decay](rendering.md) for details; in each rendering algorithm the two parameters mean a different thing.

## The speaker rig and its subsets

The renderer needs to know where your loudspeakers are: that is the **rig**,
edited in [Settings: Rig](../interface/settings-rig.md). Each speaker can
belong to one or more **subsets** (A to P). In the top bar you choose which
subset this instance plays on: for example the lower ring only, or the dome
only, without touching the rig.

## What is saved

Everything you set (rig, zones, movement, scenes, settings) is stored in the
plugin and saved with the DAW project. Closing and reopening the plugin
window does not lose anything. Several instances in the same project can
share the rig and the audio settings: see
[Settings: Network](../interface/settings-network.md).
