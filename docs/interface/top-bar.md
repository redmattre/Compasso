# Top bar

From left to right.

## Version and Credits

The logo on the left opens a small window with the name, the developer and
the **build number**. Please include the build number when you
[report a problem](../feedback.md).

![Map of the main window](../assets/img/version.png)

## Play / Pause

Starts and stops the selected movement type.

- **Play** starts the movement chosen at the top of the
  [movement panel](movement-panel.md#choosing-the-movement-type).
- **Pause** stops it. The sound stays where it was and you can move it by
  hand (drag it on the circle, or use the readheads).
- Choosing another movement type **does not start it** by itself; but if the
  transport is already playing, the new movement takes over at once.

The play/pause state is saved with the project.

## Presets

In the middle of the transport, the name of the loaded **preset** (with a
**\*** when you have changed it since). Click it to open the preset menu:
the preset folders (Rotations, Gestures…), **Save Preset…**,
**Load Preset…** and **Default**. Moving the mouse over the top bar shows
two small triangles outside the transport, to go to the previous or next
preset. Details: [Presets and scenes](presets.md).

## Speed multiplier

The value **1.00x** multiplies the speed of the movement, from **0.10x** to
**10x**: 2.00x is twice as fast, 0.50x half as fast. It works on top of
**Rate** and is handy to slow down or speed up everything without touching the
other settings.

- Drag up or down to change it (++shift++ = fine).
- Double-click (or triple-click) resets it to **1.00x**.

It is saved with the project but is **not** part of scenes or presets. Its tooltip
still says *"Mockup (non collegato)"*: that is out of date, the control works.

## SUB

The level of the subwoofer send, from **−inf** to **+6 dB** (default
**0.0dB**). Hover it to see the label **SUB**.

- Drag to change it, about 0.3 dB per pixel (++shift++ = finer).
- Double-click to type a value in dB (`-inf` is accepted).
- Triple-click resets it to 0 dB.

!!! note
    You only hear the sub once **Sub Channel** in
    [Settings: Audio](settings-audio.md#sub-channel) is set to an output
    (it is 0 = off by default). The send is a full-band copy of the input,
    with no filtering. With **AMBI** and **ambiX** output the control is
    greyed out: the sub is closed there.

## Decay

How long the sound lingers in the directions it has left, from **0** to
**5 s** (default **5ms**). Hover it to see the label **DECAY**. What it does
exactly depends on the algorithm: see [Decay](../concepts/rendering.md#decay-how-long-the-sound-lingers).

- Drag to change it; the scale is finer near zero.
- ++shift++ + drag moves in steps of exactly 1 ms.
- Double-click to type a value **in milliseconds**.
- Triple-click resets it to 5 ms.

Values under one second are shown in ms, from one second up in seconds.
Decay is the same for all movement types and is stored in scenes.

## Spread

The slider without a label, right of Decay: how wide the source is. Click or
drag anywhere on it. There is no number: the shape drawn on the circle shows
the result. In **VBAP** it goes from a point to a 90° cap; in **AMBI** it
lowers the ambisonic order down to 0 (omnidirectional). Details:
[Spread](../concepts/rendering.md#spread-how-wide-the-source-is).

Spread is remembered **separately for each movement type and each
algorithm**: switching from VBAP to AMBI, or from Perimetro to Aleatorio,
brings back the value you used there. The current value is stored in scenes.

## Algorithm

The button that reads **VBAP** chooses the renderer:

- **VBAP**: panning between the nearest speakers;
- **AMBI**: Ambisonics. Whether it is decoded on your speakers or sent out as
  an ambiX signal is chosen in [Settings: Audio](settings-audio.md#output).

The same menu is repeated at the top of the settings window. The algorithm is
saved with the project but is **not** part of scenes or presets. See
[The three algorithms](../concepts/rendering.md#the-three-algorithms).

## Settings

The button with three small sliders opens the settings window, with the tabs
[**Rig**](settings-rig.md), [**Audio**](settings-audio.md) and
[**Network**](settings-network.md). Close it with the same button or with
**Esc**.

