# The circle

The circle is where you see the space and edit it. It has two views: from
above (**2D**, the default) and in perspective (**3D**).

![Map of the main window](../assets/img/thecircle.png)

## Reading the 2D view

The 2D view is the sphere seen **from above**:

- the **top** of the circle is the front, the right side is your right;
- the **rim** is the horizon (elevation 0°), the **centre** is straight up
  (90°); the distance from the centre follows the cosine of the elevation, so
  a sound at 45° sits at about 70% of the radius and one at 60° halfway;
- sounds below the horizon cannot be told apart from sounds above it in this
  view: use the 3D view for that.

What you see on it:

- **zones**: coloured slices (see [Zones](#zones));
- **the sound** and its trail (see [The sound](#the-sound));
- **loudspeakers** (optional): small grey shapes outside the rim, at the
  speakers' azimuth. In 2D only the speakers close to the horizon (0° to 5°)
  are drawn, and only those of the selected subset.

![Zones in 2D](../assets/img/circle-zones-2d.png){ width="320" }

## The sound

The sound is drawn as its **footprint**: the area of the sphere it occupies.

- At **Spread 0** it is a solid **black dot**.
- As Spread grows, the dot fades out (it is gone at about 10% of the slider)
  and a wider, shaded shape takes its place. A small **grey dot** then marks
  the exact position.
- In VBAP, on the horizon, the shape is an **arc along the rim**, because
  there VBAP only widens the sound along the ring.
- In AMBI, at the lowest order, the whole circle is evenly tinted: the sound
  has no direction any more.
- With a **Decay** longer than 20 ms, a halo follows the sound
  and fades out over the Decay time.
- In the stereo modes there is one shape per channel, and the grey dot marks
  the centre of the pair.
- During a [transfer](../concepts/how-it-works.md#jumps-and-the-two-voices)
  you see both voices: one shrinks while the other grows.

**To move the sound by hand**, grab the black dot (or the grey dot) and drag
it. The sound stays inside the zones: if you drag into a gap, it snaps to the
nearest zone edge. This works when the transport is stopped: while a movement
is playing, the movement has priority and dragging does not move the sound
(see [Known issues](../reference/known-issues.md)).

More on what the shapes mean:
[Rendering, Spread and Decay](../concepts/rendering.md).

## Zones

### Creating a zone

Click on an **empty area** inside the circle (a small **+** appears next to
the pointer when this is possible). A new zone, 45° wide and covering the
full height (0° to 90°), is centred where you clicked. If there is not
enough room it is made narrower; if there is no room at all on the horizon,
it is placed on top of an existing zone, in a free height band. Up to 8 zones.

### Editing a zone

Move the pointer over a zone: its **handles** appear.

| Handle | Where | What it does |
|---|---|---|
| Coloured dot | on the rim, in the middle of the zone | drag to **move** the whole zone |
| White dots with an arrow | on the two edges | drag to move **that edge** |
| White dot | on the middle line, inside the zone | drag **up** to make the zone **wider**, **down** to make it narrower, symmetrically |

Positions snap to steps of 0.5°. An edit that would make two zones overlap is
simply not applied.

**Double-click any handle** to type the value: left edge, right edge, centre
or opening, in degrees (edges and centre: 0 = front, positive = clockwise,
from −180 to 180; opening: 1 to 359.5).
**Enter** confirms, **Esc** cancels.

### Zone buttons

The 8 coloured buttons under the circle turn zones on and off. They are
hidden by default: click the small **triangle on the bottom edge** of the
circle to show them. This is the **only way to switch a zone off**: there is
no delete from the circle. A switched-off zone does not keep its shape:
turning it on again from its button places a new 45° zone in a free area.

### Height band

The vertical double slider to the right of the circle sets the **minimum and
maximum elevation** of the **selected zone**; the slider takes the colour of
that zone. The selected zone is the last one you moved the pointer over:
hover the zone, then go to the slider without passing over another zone.

- Drag the two handles, or click the track to move the nearer one.
- Double-click a handle to type the value.
- The small button on top switches the zone between **hemisphere**
  (0° to 90°) and **sphere** (−90° to 90°). Switching back to hemisphere
  brings negative values up to 0°.

## Readheads

The two thin sliders move the sound by hand when no movement is playing:

- **A**, under the circle: the position **along the zones**, from the start
  of the first zone to the end of the last, skipping the gaps;
- **H**, next to the height slider: the **height inside the band** of the
  zone the sound is in (bottom = minimum, top = maximum of that zone).

While a movement plays, both follow it. See
[Zones and readheads](../concepts/zones.md#the-readheads).

## The 3D view

The **3D** button (bottom right) switches to a perspective view of the
sphere; it then reads **2D** to go back.

- **Drag on the background** to turn the view around the vertical axis.
- Zones are drawn as patches on the sphere at their real height, loudspeakers
  at their real position (those of the selected subset, as in 2D), and the
  sound at its real elevation, including below the horizon.
- Hover a zone to show its handles. Besides the azimuth handles of the 2D
  view there are two **height handles** (minimum and maximum): drag them up
  and down, or double-click them to type a value.

In the 3D view you cannot create zones by clicking or drag the sound: switch
back to 2D for that. The view and its angle are saved with the project.

![Zones in 3D](../assets/img/circle-zones-3d.png){ width="320" }

## View buttons

- **Speaker** (bottom left): shows or hides the loudspeakers on the circle.
- **3D / 2D** (bottom right): switches the view.

## Stereo mode

The button in the **top-left corner** chooses what happens to the two input
channels: **Single (mono sum)**, **Stereo small**, **Stereo large**, **Double
mirrored**, **Double opposite**. Its icon changes with the mode. See
[Stereo sources](../concepts/rendering.md#stereo-sources). The stereo mode is
saved with the project and in [preset files](presets.md), but is not part of
scenes.

## Speaker subset

The button in the **top-right corner** chooses which subset of the rig this
instance plays on. The menu lists only the subsets that some speaker belongs
to (they are defined in [Settings: Rig](settings-rig.md#subsets)); the name
of the selected one ("Subset A", or the name you gave it) is shown next to the
button. Only one subset can be
selected at a time.

The subset changes which speakers play, which speakers are drawn on the
circle and the width of the **Stereo small/large** pairs. It is stored in
scenes, but not in preset files: loading a preset keeps the subset you have
chosen.
