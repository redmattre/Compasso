# Setting up a rig

The rig is the first thing to set in a new venue. Do it once, save it to a
file, and reuse it.

## From an IEM layout file

If you already have the layout as a JSON file from the IEM plug-in suite (for
example exported from AllRADecoder):

1. Open the settings (three sliders in the top bar), tab **Rig**.
2. Click **Load** and choose the file.
3. Read the message next to the buttons: it says how many speakers were
   loaded and whether something was changed (imaginary speakers skipped,
   channels renumbered, distances limited to 50 m).
4. Check the order: the first row receives output 1. In IEM files the order
   follows the **Channel** field.

## By hand

1. Delete the example speakers you don't need (select a row, then the bin),
   or keep them and edit their values.
2. Add speakers with **+** and type their position:
    - **Az**: azimuth, 0 = front, 90 = right, −90 = left, 180 = behind;
    - **El**: elevation, 0 = ear height, 90 = straight up;
    - **Dist**: distance in metres (only for the drawing, see the note in
      [Settings: Rig](../interface/settings-rig.md#the-speaker-list)).
   If you prefer, type **X / Y / Z** in metres instead.
3. Put the rows **in the order of your outputs** by dragging the grip on the
   left of each row. Rename them if it helps (double-click the name).
4. Watch the preview on the left: it is the quickest way to spot a speaker in
   the wrong place.

!!! tip "Check the orientation"
    Place the sound by hand at the front of the circle (top): it should come
    from the front speaker. Then at the right side: it should come from the
    right. If left and right are swapped, the azimuths have the wrong sign.

## Subsets

Define subsets if you want some instances to play only on part of the rig:

1. Click the **G** button of each speaker and tick its letters. For example:
   all speakers in **A**, the lower ring also in **B**, the upper ones also in
   **C**.
2. Name the subsets with the pencil under the preview (*All*, *Ring*,
   *Dome*).
3. In the top bar, the subset button (top-right corner of the circle) now
   lists them: choose the one this instance should use.

Every speaker must belong to at least one subset, or it never plays.

## Save it

Click **Save** and choose where to write the file. You can reload it in any
project, and open it in the IEM plugins as well.

## Several instances

With the Rig tab set to **global** (the default), every instance on the
computer uses the same rig: edit it once, in any instance. See
[Several instances](instances.md).
