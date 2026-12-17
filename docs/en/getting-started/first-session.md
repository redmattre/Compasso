# Your first session

Ten minutes, from an empty track to a sound moving over your speakers. Every
step links to the page that explains it in detail.

## 1. Tell the plugin where your speakers are

Open the plugin window and click the **settings** button (three sliders, top
right). The **Rig** tab shows the loudspeaker list. The plugin starts with an
example rig of 12 speakers: replace it with yours.

- If you already have your layout as a JSON file from the IEM plug-in suite
  (for example from AllRADecoder), click **Load** and choose it.
- Otherwise edit the list: **+** adds a speaker, then type its **Az**
  (azimuth: 0 = front, positive = to the right), **El** (elevation) and
  **Dist** (distance in metres).

The **order of the list is the order of the outputs**: the first speaker
receives output 1. Close the settings with **Esc**.
More: [Setting up a rig](../workflows/rig.md).

## 2. Choose how to render

In the top bar, the button that reads **VBAP** chooses the algorithm. Keep
**VBAP** for now: it is the most direct way to place a sound between real
loudspeakers. More: [Rendering, Spread and Decay](../concepts/rendering.md).

## 3. Place the sound by hand

With the transport stopped, the black dot on the circle **is** the sound.
Drag it: the sound follows. The circle is a view from above: the top is the
front, the rim is the horizon, the centre is straight up.

## 4. Choose a movement and press Play

Next to the **Play** button, the menu that reads **Perimetro** chooses the
movement type:

- **Perimetro**: a continuous rotation.
- **Aleatorio**: random jumps from point to point.

Press **Play**. With **Perimetro** the sound goes round the circle; the
**Rate** value on the right is the time of one full turn (1.0 s by default).
Press **Play** again to stop: the sound stays where it is and you can grab it
again.

## 5. Limit where it can go: zones

By default there is one zone covering the whole circle, from the horizon to the top. Click the small
triangle at the bottom edge of the circle to show the **zone buttons**, turn
zone 1 off and click on two areas of the empty circle: you get two new zones
(coloured slices). Press **Play**: the sound now only travels inside them,
jumping across the gaps. More: [Zones and readheads](../concepts/zones.md).

## 6. Make it wider, make it linger

- Drag the **Spread** slider (top bar, right of the dB and ms values): the
  sound gets wider, and the shape on the circle grows with it.
- Drag the **Decay** value (it reads **5ms**) upwards: the speakers keep
  sounding for a while after the sound has left them, and a trail appears
  behind it on the circle.

## 7. Save it

Everything is saved with your DAW project automatically. To keep several
versions within the same project, open the **presets** strip (the small
triangle on the left edge of the circle) and click an empty slot.
More: [Presets](../interface/presets.md).

## Next steps

- Understand the logic: [How it works](../concepts/how-it-works.md).
- Every control, one by one: [The main window](../interface/main-window.md).
