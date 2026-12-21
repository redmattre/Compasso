# Random movement with Aleatorio

**Aleatorio** makes the sound jump from one random point to another, with a
random waiting time between jumps. Zones say where the points may fall, and
their weights say how often each zone is chosen.

## The basic setup

1. Choose **Aleatorio** in the top bar.
2. Set **Rate**: the waiting time between jumps is drawn each time between
   the two handles. 200 ms to 1 s gives a lively, irregular movement; 2 s to
   6 s a slow one. Double-click the track to join the handles for a regular
   pulse.
3. Set **Smooth**: 0% = hard jumps, 50% = each transfer takes half of the
   waiting time, 100% = the sound is always gliding from one point to the
   next.
4. Press **Play**.

## Choosing where the points fall

Every point falls inside one of the active zones. Open **Zone Weights** to
decide how often each zone is chosen:

- equal weights (the default, 1 for every zone): every zone comes up equally
  often, whether it is wide or narrow;
- weights 1, 1, 4: the third zone comes up four times as often as each of the
  others;
- weight 0: that zone is never chosen (it stays reachable by the other
  movement types and by hand);
- all weights at 0: weighting off, wide zones come up more often than narrow
  ones, in proportion to their width.

Weights are stored in presets, so a sequence of presets can shift the
"centre of gravity" of the movement from one area to another.

## Keeping the points apart

With **Mode** set to **Simple**, two consecutive points can fall very close to
each other. **Distributed** forbids the half of the zone around the previous
point (when the new point lands in the same zone), so each jump is clearly
audible.

## Playing on the speakers: Lock on Speaker

With **Lock on Speaker** on, every point is moved onto the nearest active
loudspeaker inside its zone. The sound then always comes from exactly one
speaker: a "pointillist" movement, closer to the classic way of moving sound
between loudspeakers. Combine it with:

- **Smooth** at 0% for clean cuts from speaker to speaker;
- a short **Decay** (50–200 ms) so that each speaker rings briefly after the
  sound has left it.

## Ideas

- One wide zone at the front with weight 4 and a small zone behind with
  weight 1: the sound lives mostly at the front, with occasional appearances
  behind.
- **Smooth** 100% with a long Rate: a slow, continuous wandering.
- Use the **subset** selector to restrict the movement to a part of the rig
  without changing the zones.
