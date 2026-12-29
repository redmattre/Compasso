# Presets and scenes

{{ product }} stores your work on two levels:

- **Scenes**: up to 16 states of the scene inside one instance, in the strip
  on the left of the circle. You recall them, or morph between them, while
  you play.
- **Presets**: files that contain a whole set of scenes. They are organised
  in folders and can be loaded in any project and any instance.

## Presets

### The preset menu

In the middle of the transport, in the top bar, you see the name of the
loaded preset, followed by **\*** if you have changed something since you
loaded or saved it. Click the name to open the menu:

| Item | What it does |
|---|---|
| a folder (**Rotations**, **Gestures**…) | Hover it to see its presets; click one to load it. |
| **Save Preset…** | Saves the current set of scenes as a preset file. |
| **Load Preset…** | Loads a preset file from any folder (for example one somebody sent you). |
| **Default** | Goes back to the state the plugin starts with. |

Loading a preset **replaces the 16 scenes** and recalls the scene that was
current when the preset was saved, without morphing.

**Previous / next.** When the mouse is over the top bar, two small triangles
appear just outside the transport: they load the previous or the next preset,
in the order of the menu, across all folders.

### What a preset contains

| In a preset | Never in a preset |
|---|---|
| the scenes (see [below](#what-a-scene-contains)), and which one is current | the rig and the speaker subset |
| the stereo mode | the algorithm (VBAP / AMBI) |
| | the speed multiplier and the **SUB** level |
| | everything in the settings window |

A preset never changes the room: you can load it on any rig.

### Where presets are stored

- **Factory presets** come with the plugin and cannot be changed.
- **Your presets** are files in **Documents/Compasso/Presets**, on Mac and on
  Windows. **Save Preset…** opens the save window in that folder.

The **folder** is the category: a preset saved in
`Documents/Compasso/Presets/Rotations/` appears under **Rotations**, together
with the factory presets of that category. To make a new category, create a
new folder there (from the save window or from the Finder / Explorer). A file
saved directly in the Presets folder appears under **User**.

Presets are `.json` files: you can copy them, send them to other people and
keep them under version control.

## Scenes

### Showing the scenes strip

The strip is hidden by default. Click the small **triangle on the left edge**
of the circle to show it: a column of numbered slots, 1 to 16, with a thin
**morph track** next to it.

### What a scene contains

| Stored in a scene | Not stored (same for all scenes) |
|---|---|
| the 8 zones: position, width, height band, hemisphere/sphere | the algorithm (VBAP / AMBI) |
| the speaker subset | the stereo mode |
| the movement type and all its parameters | the **SUB** level |
| **Rate** (minimum and maximum) | the speed multiplier |
| **Spread** (the value for the current movement type and algorithm) | the readhead positions |
| **Decay** | everything in the settings window |

### Using the slots

| Action | What happens |
|---|---|
| Click a **filled** slot | Morphs from the current scene to that one (800 ms). |
| ++alt++ (++option++ on Mac) + click a filled slot | Recalls it **instantly**, without morphing. |
| Click an **empty** slot | Saves the current state as a **new scene**, in the first free slot. |
| ++ctrl++ + click a slot (also on Mac) | **Deletes** that scene; the following ones move up by one. The last remaining scene cannot be deleted. |
| ++shift++ + drag a slot onto another | **Swaps** the two scenes. |

Filled slots always start from 1, without holes. When the plugin starts, slot
1 already contains the current state.

!!! warning "Scenes save themselves"
    There is no *Store* button: **every edit is saved into the current
    scene** straight away (moving a zone, changing Spread or a movement
    parameter, and so on). To keep a version untouched, first click an
    **empty** slot to make a copy, then go on editing the copy. To keep the
    whole set, save it as a preset.

### Morphing

**Clicking** a filled slot moves to it smoothly, in 800 ms: zone edges and
heights, Rate, Spread and Decay glide from one scene to the other, directly,
without passing through the scenes in between.

The **morph track** lets you do it by hand: drag along it to blend
continuously between neighbouring scenes. The two slots being blended are
highlighted.

Some things cannot glide and switch halfway through the morph: the movement
type and its parameters, the speaker subset, and the hemisphere/sphere mode
of the zones.

!!! note
    If you edit something while the morph track is between two slots, the
    blended state is saved into the nearest slot.

The morph time is fixed at 800 ms in this version. The **Preset Interpolation
Time** field in the settings is not connected yet.

## Presets, scenes and the DAW

The scenes and the name of the loaded preset are saved with the project,
together with the rest of the plugin state. The DAW's own preset system is a
separate thing: a DAW preset of the plugin contains the whole state of the
instance, rig included.

The plugin also offers the DAW a single "program", **Init**: the initial
state of the audio engine.

The morph runs inside the plugin window: while the window is closed, a morph
in progress does not advance.
