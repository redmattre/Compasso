# Several instances

A piece usually has several sounds moving at the same time: one instance of
the plugin per track. They all play on the same rig, and it would be tedious
to set the rig in each of them. That is what sharing is for.

## Sharing the rig

With the **Rig** tab set to **global** (the default), every instance on the
computer has the same rig:

1. Set up the rig in one instance (or load it from a file).
2. Insert the plugin on other tracks: new instances take the shared rig
   within about a second.
3. Any change to the rig, in any instance, reaches all the others, even those
   whose window is closed.

The same goes for the **Audio** tab: attack, thresholds, transfer times, sub
channel and so on.

## Keeping an instance separate

Set the switch at the bottom of the Rig (or Audio) tab to **stray**: that
instance keeps its own settings and stops receiving the others'. Switching it
back to **global** makes it adopt the shared settings again (it does not
impose its own).

## Different parts of the rig for different sounds

The subset is **not** shared: each instance chooses its own in the top bar.
So with one shared rig you can have one sound on the lower ring (subset B)
and another on the dome (subset C). See
[Setting up a rig](rig.md#subsets).

## What each instance keeps for itself

Movement type and its parameters, zones, scenes and loaded preset, Spread,
Decay, SUB level,
algorithm and stereo mode: each sound has its own scene.

## When it doesn't work

- Check the **Network** tab of each instance: **Instance Sync** must be **On**,
  and the status line should count the other instances.
- All instances must use the same **Base Port** (they follow each other
  automatically when you change it in one).
- Sharing works between instances on the **same computer** only.
- An instance whose window has never been opened, in a project where nobody
  has edited the rig yet, plays on the engine's built-in default rig, not on
  the 12-speaker example shown by the interface. Open its window once, or
  edit the rig in any instance.

See [Settings: Network](../interface/settings-network.md) for the details.
