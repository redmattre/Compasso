# {{ product }}

**{{ product }}** is a 3D spatial panner built around *movement paradigms*. Rather than drawing trajectories point by point, you define **how a sound can move** within specific spherical sectors (i.e. zones), choosing from different movement types such as rotation, random movement across space, and their variations. The plugin then renders these movements in real time through your speaker system, or outputs them as an ambisonic signal to be decoded.

It runs as a VST3 plugin (appearing in your DAW as **{{ plugin }}**) on macOS and Windows, supporting up to 64 output channels. Produced by Tempo Reale and developed by Pierpaolo Ovarini, it builds on a legacy of research, experimentation, and technological development spanning over 40 years at the research centre, bringing together the knowledge and experience accumulated through decades of work in electronic music and sound spatialization.

!!! warning "Beta"
    This is an early version, given to the first testers. Some functions are
    still missing, a few behave in ways that will change, and bugs are
    expected. The [Known issues](reference/known-issues.md) page lists what we
    already know. If you find something else, please
    [tell us](feedback.md): that is the most useful thing you can do.

## Video walkthrough

A guided tour of {{ product }}: the interface, the zones, the movement types
and the main settings.

<div class="video-wrapper">
  <iframe src="https://www.youtube-nocookie.com/embed/fiL2qf8C_PU"
          title="{{ product }}: walkthrough and introduction"
          frameborder="0" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen></iframe>
</div>

If the video does not load, watch it
[on YouTube](https://www.youtube.com/watch?v=fiL2qf8C_PU).

## Where to start

<div class="grid cards" markdown>

- **New here?** Install the plugin and make your first sound move: [Installation](getting-started/installation.md), then
  [Your first session](getting-started/first-session.md).
- **Want to understand the logic?** Read [How it works](concepts/how-it-works.md):
  it explains the ideas the whole interface is built on.
- **Looking for one control?** The [Interface](interface/main-window.md)
  section describes every button and parameter, and the
  [Parameter list](reference/parameters.md) puts them all in one table.
- **Found a problem or have an idea?** See
  [Feedback and contributing](feedback.md).

</div>

## What it can do

- Move a mono or stereo source across up to 64 loudspeakers, arranged in a ring, dome, or sphere. You can define different speaker subsets for spatialization, or use the entire rig.
- Two movement types are currently available: Perimetro, for continuous rotation, and Aleatorio, for random jumps governed by probability values assigned to each zone. You can also stop the internal transport and position the sound manually or modulate the azimuth and elevation positioning heads.
- Define up to 8 zones, each with its own azimuth range and elevation band, determining where the chosen paradigm will be moving in space.
- Choose between three rendering modes: VBAP or Ambisonics (7th order) decoded directly over the speaker system, or a raw ambiX signal (up to 7th order) for external decoding or recording.
- Control Spread (the apparent width of the sound source) and Decay (the duration of its spatial trail). Both parameters are visualized in real time and available in different implementations across all three rendering modes.
- Store up to 16 scenes per instance and morph between them; save the whole set as a preset, organised in folders, and reuse it in any project.
- Multiple instances running in the same project automatically share the speaker configuration and audio settings.

## This manual

Names of buttons and parameters are always written as they appear in the
interface, in **bold**.
