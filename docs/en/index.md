# {{ product }}

**{{ product }}** is a 3D spatial panner built around *movement*. Instead of
drawing a trajectory point by point, you describe **where** a sound is allowed
to go (zones on a sphere of loudspeakers) and **how** it should move there (a
movement type: a rotation, random jumps…). The plugin then plays that
movement in real time over your speaker rig, or as an ambisonic signal.

It runs as a VST3 plugin (it shows up in your DAW as **{{ plugin }}**), on
macOS and Windows, with up to 64 outputs. It is developed in collaboration
with Tempo Reale.

!!! warning "Beta"
    This is an early version, given to the first testers. Some functions are
    still missing, a few behave in ways that will change, and bugs are
    expected. The [Known issues](reference/known-issues.md) page lists what we
    already know. If you find something else, please
    [tell us](feedback.md): that is the most useful thing you can do.

## Where to start

<div class="grid cards" markdown>

- **New here?** Install the plugin and make your first sound move in a few
  minutes: [Installation](getting-started/installation.md), then
  [Your first session](getting-started/first-session.md).
- **Want to understand the logic?** Read [How it works](concepts/how-it-works.md):
  it explains the ideas the whole interface is built on, in five minutes.
- **Looking for one control?** The [Interface](interface/main-window.md)
  section describes every button and parameter, and the
  [Parameter list](reference/parameters.md) has them all in one table.
- **Found a problem or have an idea?** See
  [Feedback and contributing](feedback.md).

</div>

## What it can do

- Move a mono or stereo source over **up to 64 loudspeakers**, in 2D (a ring)
  or 3D (a dome or a full sphere).
- Two **movement types** in this version: **Perimetro** (a continuous rotation)
  and **Aleatorio** (random jumps, with probabilities per zone). With the
  movement stopped you place the sound by hand.
- Up to **8 zones**, each with its own azimuth range and height band: the
  sound only goes where you allow it.
- Three ways to render: **VBAP** on your speakers, **Ambisonics** decoded on
  your speakers, or a raw **ambiX** signal (up to 7th order) for an external
  decoder or a recording.
- **Spread** (how wide the source is) and **Decay** (how long it lingers
  where it has been), shown live on the circle.
- **16 presets** per instance, with morphing between them.
- Several instances in the same project can **share** the speaker rig and the
  audio settings.

## This manual

The manual exists in English and Italian (language selector at the top of the
page). Names of buttons and parameters are always written as they appear in
the interface, in **bold**.
