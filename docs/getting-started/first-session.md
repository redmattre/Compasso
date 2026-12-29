# Your first session

Five minutes, from an empty track to a sound moving over your speakers. Every
step links to the page that explains it in detail.

## 1. Tell the plugin where your speakers are

![Top Bar for Settings](../assets/img/impostazioni.png)

Open the plugin window and click the **settings** button (three sliders, top
right). The **Rig** tab shows the loudspeaker list. The plugin starts with an
example rig of 12 speakers: replace it with yours.

![Rig Tab in Settings](../assets/img/speaker-rig.png)

- If you already have your layout as a JSON file from the IEM plug-in suite's
  AllRADecoder click **Load** and choose it.
- Otherwise edit the list: **+** adds a speaker, then type its **Az**
  (azimuth: 0 = front, positive = to the right), **El** (elevation) and
  **Dist** (distance in metres).

The **order of the list is the order of the outputs**: the first speaker
receives output 1. Close the settings with **Esc**.
More: [Setting up a rig](../workflows/rig.md).

## 2. Choose how to render

In the top bar, the button that reads **VBAP** chooses the algorithm. Keep
**VBAP** for now. More: [Rendering, Spread and Decay](../concepts/rendering.md).

![Rig Tab in Settings](../assets/img/algo.png)

## 3. Place the sound by hand

With the transport stopped, the black dot on the circle **is** the sound.
Drag it: the sound follows. The circle is a view from above: the top is the
front, the rim is the horizon, the centre is straight up.

## 4. Choose a movement and press Play

At the top of the panel on the right, the menu that reads **Perimetro**
chooses the movement type:

- **Perimetro**: a continuous rotation.
- **Aleatorio**: random jumps from point to point.

Press **Play**. With **Perimetro** the sound goes round the circle; the
**Rate** value on the right is the time of one full turn (1.0 s by default).
Press **Play** again to stop: the sound stays where it is and you can grab it
again.

![Rig Tab in Settings](../assets/img/paradigma.png)

## 5. Parameters

Every paradigm has a different set o parameters you can choose; for Perimetro try changing
the rate of the circle and notice that it can modulate to audio rates. You also have
more advanced controls, to shape the circular movement in more comples forms; modulating
for example with the incorporated LFO the height of the sound object.

![Rig Tab in Settings](../assets/img/example1.png)

## 6. Limit where it can go: zones

By default there is one zone covering the whole circle, from the horizon to the top.
With the handles you can narrow and widen the single zone, and you can lower the height span
with the slider on the right. You can do all this also in the 3D view, toggling between 2D
and 3D from the button on the lower right. Keep in mind you can have multiple zones.
Now press **Play**: the sound now only travels inside them,
jumping across the gaps. More: [Zones and readheads](../concepts/zones.md).

![Rig Tab in Settings](../assets/img/handles.png)

## 7. Make it wider, make it linger

You have also controls over the rendering of the sound object:

- Drag the **Spread** slider (top bar, right of the dB and ms values): the
  sound gets wider, and the shape on the circle grows with it.
- Drag the **Decay** value (it reads **5ms**) upwards: the speakers keep
  sounding for a while after the sound has left them, and a trail appears
  behind it on the circle.

  ![Rig Tab in Settings](../assets/img/spreaddecay.png)

## 8. Save it

Everything is saved with your DAW project automatically. To keep several
versions within the same instance of the plugin, open the **scenes** strip
(the small triangle on the left edge of the circle) and click an empty slot.
To reuse the whole set of scenes in other projects, save it as a preset: click
the name in the middle of the top bar, then **Save Preset…**.
More: [Presets and scenes](../interface/presets.md).

## Next steps

- Understand the logic: [How it works](../concepts/how-it-works.md).
- Every control, one by one: [The main window](../interface/main-window.md).
