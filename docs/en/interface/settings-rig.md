# Settings: Rig

The **Rig** tab describes your loudspeakers: where they are, which output
feeds each of them, and which subsets they belong to. Open it with the
settings button in the top bar.

On the left, a 3D **preview** of the rig and the list of **subsets** in use;
on the right, the **speaker list**. The dividers between these areas can be
dragged.

## The speaker list

Each row is one loudspeaker:

| Column | Meaning |
|---|---|
| Grip (six dots) | drag to change the order |
| **G** (Tag) | the subsets the speaker belongs to: click to change |
| Number | a label for the speaker; double-click to change it |
| Name | double-click to rename |
| **Az** | azimuth in degrees, −180 to 180: 0 = front, positive = right, negative = left |
| **El** | elevation in degrees, −90 to 90 |
| **Dist** | distance in metres, 0 to 50 |
| **X Y Z** | the same position in metres: X = right, Y = front, Z = up |

Editing **Az / El / Dist** updates **X / Y / Z** and the other way round.
Click a value to type it, or drag up and down on it to change it. Click a row
(or its dot in the preview) to select the speaker.

- **+** (under the list) adds a speaker at the front, at 1 m, in subset A.
- The **bin** deletes the selected speaker. There is no undo.

!!! danger "The order of the list is the order of the outputs"
    The first row receives **output 1**, the second row output 2, and so on.
    The **number** shown in each row is only a label: changing it does not
    change the output. Reordering or deleting rows **does**: delete row 3 and
    every speaker below it moves up by one output. Check your routing after
    every change of order.

The maximum is **64** speakers (and in this version output 64 is silent, see
[Known issues](../reference/known-issues.md)). The table lets you add more
rows, but only the first 64 reach the audio engine; **Load** refuses files
with more than 64.

!!! note "Distance"
    The distance is used to draw the rig and is saved in layout files, but in
    this version it does not change the sound: all speakers are treated as if
    they were at the same distance. Gain and delay alignment for speakers at
    different distances has to be done outside the plugin.

## Subsets

Every speaker can belong to one or more **subsets**, labelled **A** to **P**.
Subsets let one rig serve different purposes: for example A = the whole rig,
B = the lower ring, C = the dome. In the top bar you then choose which subset
this instance plays on ([Speaker subset](circle.md#speaker-subset)).

- Click a speaker's **G** button: a grid of letters opens. Click letters to
  add or remove them (a speaker can be in several subsets); click outside or
  press **Esc** to close.
- New speakers start in subset A.
- The list under the preview shows the subsets that are in use. Click the
  pencil to give a subset a name (for example *Ring*, *Dome*): the name is
  what you see in the top-bar menu.

!!! warning
    A speaker that belongs to **no** subset never plays.

## The preview

The 3D view on the left shows the rig from above and in perspective. The grid
on the floor adapts to the size of the rig. Elevated speakers have a dashed
line down to the floor. **Drag** on the background to turn it,
**double-click** to go back to the initial view.

## Load and Save

The two buttons at the bottom right read and write the layout as a **JSON
file in the format of the IEM plug-in suite** (the one used by AllRADecoder),
so you can exchange layouts with those plugins.

**Load** replaces the whole rig with the file's content:

- azimuths are converted (IEM counts them anticlockwise, the plugin
  clockwise): a speaker on the left stays on the left;
- speakers are sorted by their **Channel** number and renumbered from 1; gaps
  in the channel numbers disappear (the message next to the buttons says so);
- **Radius** becomes the distance in metres (up to 50 m);
- *imaginary* speakers (used by IEM's decoder) are skipped;
- names and subsets are read if the file was saved by {{ product }};
  otherwise speakers are named SPK01, SPK02… and put in subset A.

**Save** opens a *Save as* window and writes the current rig in the same
format, with three extra fields that only {{ product }} reads (speaker names,
their subsets and the subset names). IEM plugins ignore them and read the
rest.

A message next to the buttons reports the result (for now in Italian).

If the Rig tab is set to **global**, a loaded rig is passed on to the other
instances: see [Settings: Network](settings-network.md).

## global / stray

At the bottom of the tab: **global** keeps this rig identical in all the
instances of the plugin on this computer, **stray** makes this instance
independent. Default **global**. See
[Several instances](../workflows/instances.md).
