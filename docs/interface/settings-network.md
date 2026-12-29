# Settings: Network

Several instances of the plugin in the same project (or in different
programs on the same computer) can keep some settings identical. The
**Network** tab controls how they talk to each other; the **global / stray**
switch at the bottom of the Rig and Audio tabs decides what is shared.

## What can be shared

| Group | Switch | What travels |
|---|---|---|
| **Rig** | bottom of the Rig tab | the loudspeakers (positions, names, subsets) and the subset names |
| **Audio** | bottom of the Audio tab | every setting of the Audio tab |

**global** means: this group is the same in every instance set to global.
**stray** means: this instance keeps its own. Both are **global** by default.

Not shared: the subset selected in the top bar, the movement, zones and
scenes, the loaded preset, Spread, Decay, the SUB level, the algorithm and the stereo mode.
Each instance keeps its own scene.

How it behaves:

- a change is passed on **only when you make it**: opening a plugin window
  never imposes its settings on the others;
- if two instances change the same group, the **most recent** change wins;
- instances receive the shared settings even with their window closed;
- a newly added instance takes the current shared settings within about a
  second;
- switching a tab back from **stray** to **global** does not send this
  instance's settings: it adopts the ones the others already have.

!!! note "Output of the AMBI tab"
    For **Output** (Decoder / ambiX) the instances do not copy a value, they
    copy the *intention*: an instance that is in VBAP stays in VBAP; one that
    is in AMBI switches to the same output.

## The Network tab

**Instance Sync** — **On** (default) / **Off**. Off disconnects this instance:
it neither sends nor receives.

**Base Port** — the first network port used, default **41840**. The instances
talk to each other on the computer itself (address 127.0.0.1): nothing goes
out on the network and no network connection is needed. Each instance uses
the first free port from the base port on, within a range of 64 ports, so up
to **64 instances** can take part. Change it only if another program already
uses those ports; the other instances follow automatically.

The **status line** underneath says what the instance is doing, for example
*In ascolto sulla porta 41841 · 2 altre istanze* (listening on port 41841,
2 other instances). The messages are in Italian in this version.

Sync works only inside the plugin. Both settings are saved with the project,
separately for each instance.
