# Scenes, morphing and presets

Scenes turn the plugin into an instrument for form: each slot is a state of
the scene (zones, movement, Spread, Decay), and moving between slots changes
the scene smoothly. A set of scenes can then be saved as a preset and
reused in other projects.

## Build a set of scenes

1. Show the scenes strip (triangle on the left edge of the circle). Slot 1
   already holds the current scene.
2. Shape the first scene: zones, movement, Rate, Spread, Decay.
3. Click the next **empty** slot: the current scene is copied there and that
   slot becomes the current one.
4. Change what you want for the second scene: the changes are saved into
   slot 2 as you make them.
5. Repeat for the following scenes.

!!! warning
    Every edit goes into the current slot. To try something without losing a
    scene, copy it first by clicking an empty slot.

## Move between scenes

- **Click** a slot: the scene morphs to it in 800 ms.
- ++alt++ (++option++ on Mac) + click: immediate change, no morph.
- **Morph track**: drag along the thin track next to the slots to move
  through the scenes by hand, as slowly as you like. The position between
  two slots is a real blend of the two.

During a morph, zone edges and heights, Rate, Spread and Decay glide; the
movement type, its parameters, the subset and the hemisphere/sphere mode
switch halfway.

## Reorganise

- ++shift++ + drag a slot onto another to swap them.
- ++ctrl++ + click to delete a slot (the following ones move up).

## Tips

- Zones that move from one scene to the next glide around the circle by the
  shortest way: a zone at the front can turn into a zone on the right in one
  smooth gesture.
- Two scenes with the same zones and a different **Spread** give a morph
  that "opens" and "closes" the sound.
- A switched-off zone grows out of (or shrinks into) its left edge during a
  morph.
- Recalling scenes from the DAW timeline is not possible yet: scenes are
  recalled from the plugin window. For time-based changes, automate the
  individual parameters (see [Parameter list](../reference/parameters.md)).

## Keep the set as a preset

1. Click the preset name in the middle of the top bar, then
   **Save Preset…**.
2. Choose a folder inside **Documents/Compasso/Presets** (it becomes the
   category, for example *Gestures*) and a name.
3. From now on the preset appears in the menu, in that folder. In another
   project, open the menu and click it: the 16 scenes come back, with the
   stereo mode.

The rig and the audio settings of the other project are not touched. See
[Presets and scenes](../interface/presets.md).
