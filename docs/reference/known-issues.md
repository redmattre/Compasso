# Known issues

What we already know about this beta. If you find something that is not here,
please [report it](../feedback.md).

## Audio

**Output 64 is silent.** The engine is exported with a tool (RNBO 1.3.5) that
passes only the first 63 outputs of the renderer. A speaker on output 64 does
not play, and the ambiX signal at the 7th order lacks its last channel (up to
the 6th order, 49 channels, the signal is complete). Waiting for a fix from
the tool's makers.

**Interpolation Factor uses whole values only.** 1.5 behaves like 1, 2.7 like
2.

**The sub has no filter.** It is a full-band copy of the input, added to the
chosen output. Filter it after the plugin or in the subwoofer.

**Speaker distance does not change the sound.** It is used for the drawing
and saved in the files, but all speakers are treated as equidistant.

**Interpolation Time is lost after a movement.** Perimetro and Aleatorio set
the transfer time themselves while they play, and the interface sends the
Interpolation Time again only when you change it. After a movement has
played, hand jumps use the last time the movement set. Touch the setting to
restore it.

**The sound may jump when you stop a movement.** When the transport stops,
the readheads take over from the movement's last position, but in some cases
they read it differently: Perimetro with gaps between zones or with Tilt,
Aleatorio with zone weights that do not match the zone widths (including
equal weights on zones of different width) or with Distributed. Being
checked.

**VBAP on the horizon needs ring speakers.** Within 5° of the horizon VBAP
uses only the speakers of the ring in the selected subset. With a subset that
has none (a dome only, for instance) a sound on the horizon goes silent or
freezes. This happens with the default zone and Elevation 0.

**Lock on Speaker stays on after stopping**, if Aleatorio is the selected
movement: dragging the sound by hand then snaps it to the speakers.

**Rate at 0.** A Rate of 0 ms stops the movement from working properly: keep
at least a few milliseconds.

## Interface

**Preset Interpolation Time is not connected.** Preset morphs always last
800 ms.

**Dragging the sound while a movement plays.** The dot follows the mouse, but
the sound keeps following the movement: hand control works only with the
transport stopped.

**Zone order: drawing and sound can disagree.** The engine chains the zones
in order of their number, the interface in clockwise order starting from 0°.
If the zone numbers are not in clockwise order, or a zone crosses the front
(0°), readhead A and the dot may not match what you hear. Keep the zone
numbers in clockwise order.

**Stereo width: drawing and sound can differ.** The engine computes the width
of the Stereo small/large pair from the ring speakers only (within 5° of the
horizon), the drawing from all the speakers of the subset. On rigs with
elevated speakers the drawn width may differ from the heard one.

**A morph can make zones overlap.** Direct edits never let zones overlap; a
morph between two presets does not check it.

**Rate is a time, not a speed.** The label says *Rate*, but a larger value
means a slower movement. The unit is written only once (`200–1.0 s` means
200 ms to 1.0 s).

**Spread has no numeric value.** Its value can be read only from the shape on
the circle.

**Max Order is not greyed out with the internal decoder**, where it has no
effect.

**Elevation LFO and Elevation.** When the LFO is on, the **Elevation** slider
is ignored but not greyed out.

**Readhead H labels.** The 0°/90° labels next to the H slider suggest absolute
degrees; the slider actually sets the height inside the current zone's band.

**Speakers in 2D.** The 2D view draws only the speakers between 0° and 5° of
elevation; the others are visible in the 3D view.

**Zones can be switched off only with the zone buttons**, which are hidden by
default (triangle on the bottom edge of the circle).

**Some text is in Italian**: tooltips, the status messages of the Rig and
Network tabs, the *Generali* page of the Audio tab, the names of the movement
types. The speed multiplier tooltip (*Mockup (non collegato)*) is out of date:
the control works.

**The instance label always reads #1.**

**The width of the Rig tab columns** is not remembered when the window is
reopened.

## Project and automation

**The interface wins over automation when the window is reopened.** If
automation changed a parameter while the window was closed, reopening the
window sends again the value the interface remembers.

**The DAW sees all the engine parameters**, including speakers and subsets,
which should not be automated.

**A morph does not advance while the window is closed.**

**An instance never opened**, in a project where nobody has edited the rig,
plays on the engine's built-in default rig. Open its window once, or edit the
rig in any instance.

## Platforms

**Windows** is built automatically but has been tested very little.
**Hosts other than REAPER** have been tested very little.
