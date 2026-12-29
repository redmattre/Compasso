# Glossary

**ACN / SN3D / ambiX** — The conventions of the ambisonic signal produced
with ambiX output: channels in ACN order, SN3D normalisation. "ambiX" is the
common name for this combination.

**AllRAD** — The method used by the internal ambisonic decoder: it decodes to
a dense set of virtual directions and pans them onto the real speakers. It
works well on irregular rigs.

**Algorithm** — How the position is turned into speaker signals: VBAP or
Ambisonics (AMBI). Chosen in the top bar.

**Azimuth** — The horizontal direction. 0° = front, growing clockwise:
90° right, 180° behind, −90° (or 270°) left.

**Decay** — How long a direction keeps sounding after the sound has left it.

**Elevation** — The vertical direction. 0° = horizon, 90° = straight up,
negative = below the horizon.

**Footprint** — The shape drawn on the circle for the sound: the area of the
sphere it occupies, with its trail.

**Height band** — The range of elevations of a zone, from its minimum to its
maximum.

**Hemisphere / sphere** — The two modes of a zone's height band: 0° to 90°,
or −90° to 90°.

**Movement type** (paradigm) — The way the sound moves when playing:
Perimetro (rotation) or Aleatorio (random jumps).

**Order** (ambisonic) — The spatial resolution of an ambisonic signal: higher
orders are sharper and need more channels, (order + 1)². Order 0 is
omnidirectional.

**Preset** — A file with a whole set of up to 16 scenes and the stereo mode.
Presets are organised in folders (categories) and can be loaded in any
project. They never contain the rig or the audio settings.

**Scene** — A stored state within an instance: zones, subset, movement,
Rate, Spread, Decay. Up to 16, in the strip on the left of the circle; you
can morph between them.

**Readhead** — The two controls that place the sound by hand: A (along the
zones) and H (height inside the zone).

**Rig** — The list of loudspeakers with their positions.

**Spread** — How wide the sound is.

**Subset** — A group of speakers of the rig, A to P. Each instance plays on
one subset.

**Transfer** — The crossfade between the two voices that happens when the
sound jumps.

**VBAP** — *Vector Base Amplitude Panning*: panning between the two or three
loudspeakers closest to the direction of the sound.

**Voice** — One of the two copies of the sound (A and B) the plugin uses to
make jumps without clicks.

**Zone** — A part of the sphere where the sound is allowed to go: an azimuth
range and a height band. Up to 8.

**global / stray** — Whether an instance shares its rig (or audio settings)
with the other instances, or keeps its own.
