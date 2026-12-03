cat >> /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md <<'EOF'

### The blocking item, judged twice

#### 1. A ladder lowered while the sheet leaves leaves the floor above it

**First judgement.** In the cured `SheetContent.vue`:

- the open watcher, on an open that finds the box above 0 (a reopen mid-exit), keeps the floor
  the close set, `min(lowestRung, t)` at the close, and sets `edgeComing`;
- the `lowestRung` watcher acts only while `edgeComing`, so a rung the host lowered while the
  sheet left was passed over then, and it does not fire again at the reopen, since the ladder
  has not changed since;
- the floor clears only once `t >= max(floor, lowestRung) - 1e-3`.

So a sheet that comes to rest at the new, lower rung never reaches its floor. The floor stays
above 0 for the whole open: the dim stays on the ramp, `law(t) * t / floor`, and the plate
keeps `data-past-edge`.

The witness is `harness/c8-leave-lower.test.ts`, built on the record's own fixture for the
floor tests (the engine stood in by refs). A modal sheet on `[0.55, 1]` opens and rests at
0.55. It is closed, the host sets `[0.3, 1]` with the box at 0.45 on its way out, and opens it
again at 0.4. It comes to rest at 0.3, and is then brought to 0 while it stays open, a release
its host refuses:

| tree | at rest at 0.3: dim (the law is 0.412), `data-past-edge` | at 0, still open: dim, `data-past-edge` |
|---|---|---|
| 11.1.1 | the law | 0.28, none (passes) |
| `cure` (bottom and right) | **0.225**, **on** | **0.000**, **on** |
| `c1112` (bottom and right) | **0.225**, **on** | **0.000**, **on** |
| `fix` | the law, none | 0.28, none (passes) |

In a browser, `critic-c8.mjs floor` reads the same open on every frame: the bottom sheet at
390x844 and the right one at 1440x900, the host's write 60 ms into the exit and the reopen
150 ms after the close, two runs each, the end read 1.6 s on:

| cell | engine | plain | cure | c1112 | fix |
|---|---|---|---|---|---|
FLOOR_TABLE

On the cure the dim climbs from the exit's 0.08 after the reopen and stops at 0.225, with the
box at rest. Nothing steps: what is wrong is where it rests.

**Second judgement.** Who meets it? It needs a ladder lowered while the sheet leaves and an
open before the sheet has gone, within its 0.75 to 0.8 s exit.

- Home Assistant's phone sheet does fit its ladder while it leaves: its observers stay until
  the unmount (`watchContent`, `fit`). But it never opens the same sheet again. Its `open`
  starts true and `leave()` only sets it false, so a tile tapped again mounts a new sheet with
  a fresh floor.
- atlas's entity sheet does open again mid-exit (a new selection sets `open` while the last one
  leaves) and sets its first rung as it does (`EntityDetail.vue` 286 and 315). But it is a
  non-modal sheet at the foot: it has no dim, and `data-past-edge` moves only a side plate.
- keyframes.js's rail changes its ladder only with the layout, and its lowest rung stays 0.36.

So no consumer I read reaches it today, and the trigger is narrow. It is still the cure's own:
the floor is state this round added, and the record's rule ("the floor clears once the sheet
reaches the higher of the floor and the live lowest rung") has no path for a floor above the
rung the sheet rests at. Where it is reached it is worse than 11.1.1, in the two ways the
seventh round kept the floor from: a page held under a dim faded to nothing, and a side plate
past its edge with its grip out of reach. 11.1.1 rests at the law and keeps 0.28 and the 42 px
strip. The brief asks (A) to be no worse than 11.1.1 where 11.1.1 holds. Confirmed; it
blocks, and its cure is one line.

**Cure.** At a reopen mid-exit, bring the floor to the ladder as it now stands, the way a rung
lowered on the way in is brought: it travels down on the `dock` spring if the live lowest rung
is below it, and stays if not. Name the `lowestRung` watcher's body and call it from the open
watcher's reopen arm:

```ts
        if (isOpen) {
            if (t <= 1e-4) seatFloor(lowestRung.value);
            else lowerFloor(lowestRung.value);
        } else if (edgeFloor.value === 0) seatFloor(Math.min(lowestRung.value, t));
```

with `function lowerFloor(rung: number) { … }` holding the watcher's body unchanged and
`watch(lowestRung, lowerFloor)`. This is `trees/c8-fixb`'s `SheetContent.vue`.

**Witness.** The test above as a fifth floor test in `sheet-motion.test.ts`, red on the current
patch in both arms and green on 11.1.1 and with the line; and the floor lane's two
`leave-lower-reopen` cells, which on the trial rest at the law with `data-past-edge` off in
both engines, with their largest step between two frames no larger than the cure's other
cells'. Over the cured floor, `slide.patch`'s first `SheetContent.vue` hunk (the floor block it
removes) no longer applies, so it is cut again.
EOF
echo ok