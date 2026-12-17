# Presets

Each instance has a bank of **16 presets**: snapshots of the scene that you
can recall, or morph between.

## Showing the presets strip

The strip is hidden by default. Click the small **triangle on the left edge**
of the circle to show it: a column of numbered slots, 1 to 16, with a thin
**morph track** next to it.

## What a preset contains

| Stored in a preset | Not stored (same for all presets) |
|---|---|
| the 8 zones: position, width, height band, hemisphere/sphere | the algorithm (VBAP / AMBI) |
| the speaker subset | the stereo mode |
| the movement type and all its parameters | the **SUB** level |
| **Rate** (minimum and maximum) | the speed multiplier |
| **Spread** (the value for the current movement type and algorithm) | the readhead positions |
| **Decay** | everything in the settings window |

## Using the slots

| Action | What happens |
|---|---|
| Click a **filled** slot | Morphs from the current scene to that preset (800 ms). |
| ++alt++ (++option++ on Mac) + click a filled slot | Recalls it **instantly**, without morphing. |
| Click an **empty** slot | Saves the current scene as a **new preset**, in the first free slot. |
| ++ctrl++ + click a slot (also on Mac) | **Deletes** that preset; the following ones move up by one. The last remaining preset cannot be deleted. |
| ++shift++ + drag a slot onto another | **Swaps** the two presets. |

Filled slots always start from 1, without holes. When the plugin starts, slot
1 already contains the current scene.

!!! warning "Presets save themselves"
    There is no *Store* button: **every edit is saved into the current
    preset** straight away (moving a zone, changing Spread or a movement
    parameter, and so on). To keep a version untouched, first click an
    **empty** slot to make a copy, then go on editing the copy.

## Morphing

**Clicking** a filled slot moves to it smoothly, in 800 ms: zone edges and
heights, Rate, Spread and Decay glide from one preset to the other, directly,
without passing through the presets in between.

The **morph track** lets you do it by hand: drag along it to blend
continuously between neighbouring presets. The two slots being blended are
highlighted.

Some things cannot glide and switch halfway through the morph: the movement
type and its parameters, the speaker subset, and the hemisphere/sphere mode
of the zones.

!!! note
    If you edit something while the morph track is between two slots, the
    blended scene is saved into the nearest slot.

The morph time is fixed at 800 ms in this version. The **Preset Interpolation
Time** field in the settings is not connected yet.

## Presets and the DAW

The 16 presets are saved with the project, together with the rest of the
plugin state. They are independent of the DAW's own preset system: if you
save a DAW preset of the plugin, it contains the whole state, presets
included.

The morph runs inside the plugin window: while the window is closed, a morph
in progress does not advance.
