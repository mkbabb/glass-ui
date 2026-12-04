# The sheet rows for 11.2.0, round 4: the detented sheet's whole slide

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat. Round 4 ran on 2026-12-04 from
06:48, on the round-3 critic's findings (`critique.md`, "Round 3") and the orchestrator's brief
for this round. One row is open:

- **MB-08.** The detented sheet's close shrank the box before it slid off; the ask is that the
  box leaves whole, by a slide at a fixed size. It comes in the same way.

G-HS-3 (a control in the header takes its press) and G-HF-SCROLL-1 (the sheet keeps its wheel)
landed on `release/11.2.0` as `121063eec` and `b3939cbb8`, and phone-register's three rows as
`c454c056f`, `a40a378e9` and `11c92fbc3`. They are closed, with round 2's witnesses
(`r2/ROOT.md`); this round does not change them. Round 3's record and patches are kept whole
under `r3/` (`r3/ROOT.md`, `r3/SITES.md`, `r3/LANDING.md`, `r3/rows/`); where MB-08's cure did
not change, this record points there.

MB-08 is a fix: no name is added to or removed from the package's surface, and no prop, slot or
event changes. Nothing is committed in the repo. The patches are files in this folder;
LANDING.md says how they land.

## Round 4's items

| item | cause | cure | reading |
|---|---|---|---|
| B1. A second press during the open froze the sheet partway in | `holdSlide` called `releaseHold()`, which took off the first press's end listeners and cancelled its resume frame; then `travel.hold()` refused, the travel being held already, and nothing was left to run the open on | a press that finds the slide held joins the hold: the hold keeps the pointers pressing it, a new press adds its pointer and cancels a pending resume frame, and the open runs on the frame after the last of them ends | the critic's cells, Chromium and WebKit: every cell that froze on round 3 (19 to 161 px of foot past the screen's edge, the plate paused) reaches its rung, 337.61, with the dim at 0.544, on all three cuts; the box holds 0 px under the presses. The two unit cells fail on round 3's source |
| S4. `useSheetDetents` on its own landed its open and close at once | round 3 moved the open and close onto the compositor's slide, and with no box handed to it the engine landed the leg | `playPath` (`travel.ts`): the same path, played on the page's frames into the scalar, with the box held at its size; `slide()` plays it when the engine has no sheet. `SheetContent` always hands its sheet, so it is unchanged | a unit cell: the scalar rises and leaves over frames, the mount goes at the end; it fails on round 3's source. The `./sheet` entry's declarations are the head's |
| S3. On its own MB-08 jumps a refused release under Reduce Motion | MB-08 settles a refused release on the rung leg, which lands at once under reduced motion; row 203 fades it out and in | MB-08 lands after row 203, as the orchestrator ruled at 04:00 and the surfaces lane's LANDING orders. The cut that lands is `rows/mb-08.over-r203.patch` (or the stack's, below) | Chromium: on MB-08 alone the box jumps 497.38 px in a frame while it shows; over row 203 the plate fades out first, and its largest step while it shows is 62.18 px, the drag's own |
| S2. The order with the surfaces lane | round 3's stack rested on the surfaces lane's over-sheet-rows cuts, which that lane withdrew | MB-08 is cut three ways: over the head, over row 203, and over the surfaces lane's stack as it stood at 06:55, merged by hand in two places; row 167's test change is answered | below, "The order with row 203 and the surfaces lane" |
| S1. SITES: atlas's HF-9 spec goes red | the spec reads the box's height for the close's motion | SITES tells atlas which lines to change and to what | SITES.md, atlas |

## The base

`release/11.2.0` at `49cc730eaeea2a111e50fcf9718c11bf53bab700`, its log read with `git -C
~/Programming/.glass-release-1120 log` at 06:48, local and on `origin` (`r4/readings/setup.log`).
It is six commits past round 3's base, `b3939cbb8`: Blob, the fourier field, the viz reveal and
the scroll ring. None touches a sheet, dialog or shared overlay file, or the exits spec.
- phone-register's `cure.patch` (`ae79b66d…`) and round 2's `rows/g-hs-3.patch` and
  `rows/g-hf-scroll-1.patch` each reverse clean on it.
- repin-leave's `landing.patch` neither applies nor reverses: the 11.1.4 merge (`8a6228b55`)
  holds its landed form (`c55b2add5`).

**The head moved during the round.** At 08:01 `release/11.2.0` took three slider commits and
now reads `237e9fa69c623a82a0dc0c17b86b02715cbc8818` (read again at 08:13, local and on
`origin`; `r4/readings/head237.log`):
- `48226de2a` fix(slider): a touch on a slider waits for its direction;
- `0ade24dd8` fix(slider): a press on a disabled slider changes nothing, and a tap leaves no hover;
- `237e9fa69` feat(slider): a slider meets the 44 px touch target.

They touch 16 files, and one sheet file: two lines of the comment over `INTERACTIVE` in
`detents/use.ts`. MB-08's hunk at `use.ts:76` carries that comment as context, so the cuts made
over `49cc730ea` stopped applying there ("patch failed: src/components/sheet/detents/use.ts:76",
`r4/readings/head-237e9fa69.log`). That is the one hunk MB-08 shares with the slider rows, and
only as context. The cuts were made again over the new head (`r4/head237.sh`, `r4/cut5.sh`):
- `rel2` is `rel` with the head's diff (`49cc730ea..237e9fa69`, `docs/` left out); its files match
  the head's, outside the two doc folders the archive leaves out.
- Each old cut went on three-way, with no conflict: `mb5` (`rel2` with the plain cut), `r2032`
  (`rel2` with row 203, plain), `mb5o`, `st3` (`rel2` with the surfaces lane's nine as they stood
  at 08:08, each plain) and `mb5s`. The new cuts are `git diff` of each pair; the old ones are
  kept in `rows/49cc730ea/`.
- Each new branch is its old one moved by the head's diff alone: the lines `git diff` changes
  from `mb4` to `mb5`, from `mb4o` to `mb5o` and from `mb4s2` to `mb5s` are the lines it changes
  from `rel` to `rel2`, byte for byte.
- The new cuts differ from the old ones in the index line and the one context line, and the
  stack's cut also in one hunk header (`r4/readings/cut5.log`).

So every browser reading below, except the last gate turn in each engine, ran on trees over
`49cc730ea`, with the same MB-08 code as the new cuts. On the new head, the sheet, dialog and
slider units and one turn of the exits gate in each engine were read again ("The gates",
"Units").

**It moved again before the round closed.** At 08:29 it read `908a3d985a48df8dc05194622d1f4e450105dd47`,
five commits past `237e9fa69` (Blob's hue ease, the viz pause and context-restore fixes, the
fourier field's clock test). They touch no sheet, dialog or overlay file and not
`tests/setup.ts`. `rows/mb-08.patch` and `cure.patch` apply there (`--check`, a private index
over the release checkout), and every file the over-row-203 and stack cuts and row 203 touch
reads the same at both commits (`r4/readings/head-908a3d985.log`). Nothing was read again in a
browser for this move.

The tree `trees/sr4` (removed at the round's end, "The trees") was a `git archive` of
`49cc730ea` without `docs/`, its own git root, with `node_modules` a link to the main
checkout's. The archive went through `tar --exclude='docs'`, which also left out `tests/docs/`
(two tests of the docs' consumer paths); `rel2` leaves out the same. Its branches:

| branch | what | tree |
|---|---|---|
| `rel` | the head | `cfa82fc6` |
| `mb3` | round 3's `rows/mb-08.patch` (`38384053…`), reproduced byte for byte as `r3/rows/mb-08.patch` | `218e173d` |
| `mb4` | this round over `49cc730ea`: `rows/49cc730ea/mb-08.patch` | `94aedd36` |
| `r203` | the head with the surfaces lane's `r203.patch` (`200cf0db…`) | |
| `mb3o` | `r203` with round 3's `mb-08.over-r203.patch` (`080c6c48…`, kept as `r3/rows/`) | `33e24aec` |
| `mb4o` | `mb3o` with this round's two commits picked over it: `rows/49cc730ea/mb-08.over-r203.patch` | `c75f93c1` |
| `st` | the head with the surfaces lane's patches as they stood at 06:55, in their order (85, 67, 65, 71, 68, 203, 167, 218, 86) | `dbe18e79` |
| `mb4s` | `st` with MB-08 over it, merged by hand: `rows/49cc730ea/mb-08.over-surfaces.patch` | `abe56dcf` |
| `st2`, `mb4s2` | the same with the surfaces lane's patches as they stood at 08:08, and the same patch applied plain | `a940a83c`, `26690848` |
| `rel2` | the head at `237e9fa69` | `e43d0243` |
| `mb5` | `rel2` with MB-08: `rows/mb-08.patch`, `cure.patch` | `8bbe2ba4` |
| `r2032`, `mb5o` | `rel2` with row 203, then MB-08: `rows/mb-08.over-r203.patch` | `2a887ca4`, `02113f58` |
| `st3`, `mb5s` | `rel2` with the surfaces lane's nine as they stood at 08:08, then MB-08: `rows/mb-08.over-surfaces.patch` | `0dfd869c`, `feec3d27` |

## B1: a second press joins the hold

The critic's reading of the cause holds. On round 3, `holdSlide` (`detents/use.ts`) ran:

```ts
releaseHold();
if (!mine.hold()) return;
```

A second press while the first held the open (a second finger, or the same pointer pressing
again before the first press's resume frame) took off the first press's `pointerup` and
`pointercancel` listeners and cancelled its pending frame. Then `travel.hold()` refused, because
the travel was held already (`travel.ts`, `if (stopped || held || kick) return false`), so
`holdSlide` returned with the slide paused and nothing to run it on. Every later press took the
same path.

Now the hold has four parts (`use.ts`, "a press that is not a drag"): the slide it holds
(`holding`), the pointers whose presses hold it (`pressing`), the frame that runs the open on
(`resume`), and whether a rung was written under it (`heldWrite`).
- A press on a slide nobody holds holds it, as before, and listens on the window for the ends
  of presses.
- A press that finds the slide held joins: it adds its pointer and cancels a pending resume
  frame.
- Each `pointerup` or `pointercancel` takes its pointer out. When the last is out, the next
  frame runs the open on (`runOn`), as round 3's single press did: toward a rung written under
  the hold by `openOn`, otherwise on from where the box held.
- A drag, a rung leg, a close and the scope's end release the hold whole through
  `stopSlide()`, as before.

**Units** (`sheet-travel.test.ts`, "a second press while a press holds the open joins the
hold"):
- "runs the open on once both presses of two pointers have ended": Clear pressed by pointer 5,
  Act by pointer 6, 6 lifted. A frame later the slide still holds (one slide, paused). 5 lifted;
  a frame later the open runs on, a second slide from where the box held, to rest.
- "runs the open on after one pointer's press, its end and a second press, all before a frame":
  pointer 5 down, up, down. A frame later the slide still holds. Up; a frame later it runs on.

On round 3's `use.ts` and `travel.ts` both fail: the slide never runs on (`[true, false, 1]` and
`[false, 1]` against `[true, true, 2]` and `[true, 2]`; `r4/readings/red-b1-on-mb3.log`).

The cells read `first.cancelled` where the critic's read `first.paused` false: the run-on is a
new slide from where the box held, which cancels the first, as the suite's single-press cell
reads. The test's stand-in for `Element.animate` leaves `paused` set on a cancelled animation, so
the critic's cells as written read `[true, 2]` on this cut, the open run on, and `[true, 1]` on
round 3 (`critic-cells-mb4.log`, `critic-cells-mb3.log`).

**Browser readings.** The critic's page and probe (`critic3/app/Page.vue`, `critic3/probe.mjs`,
groups `freeze` and `long`, and `critic3/diag-twotouch.mjs`), built at each branch into
`trees/sr4-dist` (`r4/build.sh`) and run by `r4/run.sh`: one browser a run, a context a cell,
390 × 844, the modal bottom sheet at 0.6 of `[0.3, 0.6, 0.9]`, whose rest top is 337.61 with the
dim at 0.544. The box's top 1.6 s after the open (6 s in the two `long` cells), Chromium
(`r4/readings/c-freeze-summary.txt`):

| cell | lead (ms) | head | round 3 | this cut | over row 203 | over the stack |
|---|---|---|---|---|---|---|
| `two`: a mouse press on Clear, a CDP touch on Act 60 ms in | 150 | 337.61 | 447.75, paused | 337.61 | 337.61 | 337.61 |
| | 220 | 337.61 | 372.69, paused | 337.61 | 337.61 | 337.61 |
| | 220, at 6 s | 337.61 | 377.90, paused | 337.61 | 337.61 | 337.61 |
| `dbl`: one pointer down, up, down, up in one task | 150 | 337.61 | 460.73, paused | 337.61 | 337.61 | 337.61 |
| | 220 | 337.61 | 377.97, paused | 337.61 | 337.61 | 337.61 |
| | 220, at 6 s | 337.61 | 383.79, paused | 337.61 | 337.61 | 337.61 |
| `busy`: a real down, up, down, up queued behind a 150 ms task | 220 | 337.61 | 367.88, paused | 337.61 | 337.61 | 337.61 |
| two fingers by CDP touch, Clear then Act, lifted together | 180, 220, 260 | 337.61 each | 405.78, 371.89, 353.42, paused | 337.61 each | 337.61 each | 337.61 each |
| `ctl` (one press), `offdrag` (a press moved 150 px up off Clear), `busy` at 150 | 150, 220 | 337.61 | 337.61 | 337.61 | 337.61 | 337.61 |

- Round 3's frozen cells hold the dim at 0.480 to 0.528. Every cell at 337.61 rests at 0.544.
- From the first press on a control to the last release, the box's top moves 0 px on every cut
  (`c-hold-summary.txt`). That is 25 to 27 frames under two presses, 15 or 16 under one and 39
  to 42 under the press dragged off. In the `dbl` and `busy` cells the presses and releases come
  in one task, with no frame between.
- Clicks land as on round 3:
  - Clear once on a release over it;
  - Act on the second pointer;
  - Clear twice in `busy` at 220, on every build, the head included.

  On this cut `ctl` at 150 met the header and clicked nothing.
- The largest one-frame step of the box is 25 to 31 px and of the dim 0.046 to 0.057 on every
  build. `busy` at 150 reads 73 to 87 px on every build, the head included: the frame after the
  150 ms task.

WebKit, by mouse, the second pointer by script (`w-freeze-summary.txt`):

| cell | lead (ms) | head | round 3 | this cut | over row 203 | over the stack |
|---|---|---|---|---|---|---|
| `two` | 220 | 337.61 | 385.14, paused | 337.61 | 337.61 | 337.61 |
| | 220, at 6 s | 337.61 | 385.14, paused | 337.61 | 337.61 | 337.61 |
| `dbl` | 150 | 337.61 | 490.90, paused | 337.61 | 337.61 | 337.61 |
| | 220 | 337.61 | 399.72, paused | 337.61 | 337.61 | 337.61 |
| | 220, at 6 s | 337.61 | 398.74, paused | 337.61 | 337.61 | 337.61 |
| `busy`, `ctl` at 220, `offdrag` at 220 | | 337.61 | 337.61 | 337.61 | 337.61 | 337.61 |

Where the press met the plate rather than a control, the sheet goes where a catch takes it:
- `ctl` at 150: the head and round 3 seat it on 0.3, at 590.81;
- `offdrag` at 150: every build drags it to 0.9, at 84.41.

Over the stack, `ctl` at 150 met the header and the sheet ran on to 337.61. With row 167 a press
there is a tap until it moves (below).

**The rest of MB-08 on this cut** (Chromium, the critic's `refuse` and `rev` groups on round 3,
this cut, over row 203 and over the stack; `c-refrev-summary.txt`):
- A refused release springs back to its rung: 337.61, or 307.2 on the side sheet. The host's
  `park` seats the sheet on 590.81, or 665.61 on the side sheet. `later` leaves 420 to 438 ms
  after the host's close.
  - One side-sheet cell on this cut ended on 0.35 at 665.61. Its drag was let go short (the box
    reached 676.55, not the edge), so no close was asked.
  - That cell ran three more times on the head, round 3, this cut and over row 203
    (`c-sideref-summary.txt`). Round 3, this cut and over row 203 sprang back to 307.2 in 3 of 3;
    the head stayed in its 42 px strip at 982, as round 3 read.
- The reversed close keeps 506.39 px on every frame, and 716.8 on the side sheet. The bottom
  sheet's largest step is 24.6 to 29.8 px, and under Reduce Motion it does not move.
- Under Reduce Motion a refused release, read with the critic's `sum203.py`:
  - round 3 and this cut jump 497.38 px in a frame while the plate shows, the dim stepping
    0.259 (S3);
  - over row 203 and over the stack the plate fades out first; its largest step while it shows
    is 62.18 px, the drag's own, and the dim's 0.052 to 0.057.

## S4: the engine on its own keeps its motion

Round 3 moved the open and the close onto the compositor's slide (`playTravel`). With no sheet
to hand it a box, `slide()` landed the leg at once, so `useSheetDetents` called alone (through
the `./sheet` subpath) opened and closed in one frame, where the head ran the scalar on its
spring.

Now `travel.ts` has `playPath(leg, frame, done)`: the same sampled path as `playTravel`'s,
played on the page's frames and handed to `frame` as a progress, with the same first frame, a
`hold()` and a `stop()`. In `slide()`, when the engine has no sheet, the scalar takes the path
(`t = q × at`) while the box holds its size (`size = at`). That is how the head's open showed it
(`rising` and `t`), and the close now keeps the box whole the same way. The scalar is seated
where the path starts, so a watcher never sees the rest size first. `playTravel`'s reading of
its path (`pathAt`) is shared. `SheetContent` always hands its sheet, so nothing changes for a
sheet.

- **Unit** (`sheet-travel.test.ts`, "the engine on its own runs its open and close through the
  scalar"):
  - the composable alone, `[0.5, 1]` at 0.5;
  - opened, `size` is 0.5 at once and `t` climbs over frames, never falling, to 0.5;
  - closed, `size` stays 0.5, `t` falls over frames and `present` goes false at the end.

  On round 3's source `t` reads 0.5 at once (`red-s4-on-mb3.log`).
- The surfaces lane's row 167 adds `sheet-drag-tracking.test.ts`, which runs the composable
  alone. It passes on the stack.
- **Declarations** (`vue-tsc -p tsconfig.build.json` on this cut into `trees/sr4-dts/mb4`,
  against round 3's builds of the head and round 3 in `trees/sr3-dts`; `r4/readings/dts.log`):
  - `components/sheet/index.d.ts` (the `./sheet` entry), `motion.d.ts`,
    `detents/projection.d.ts` and `SheetContent.vue.d.ts` are the head's byte for byte;
  - `detents/use.d.ts` differs from round 3's by one line of the `t` doc comment;
  - `detents/travel.d.ts` adds `playPath`. Neither module is re-exported or in the exports map.

## The order with row 203 and the surfaces lane

Row 203 lands first, by the orchestrator's ruling at 04:00 and the surfaces lane's order. MB-08
alone jumps a refused release under Reduce Motion (S3, read again above), so **MB-08 does not
land before row 203.** `rows/mb-08.patch` is cut over the head for the checks; the cut that
lands is `rows/mb-08.over-r203.patch` over row 203, or `rows/mb-08.over-surfaces.patch` over the
surfaces lane's whole stack, whichever is on the branch then.

The surfaces lane rebuilt rows 85, 68 and 167 during this round. Their sha256 prefixes as read:

| row | at 04:06 (their LANDING) | in the stack (06:55) | at 08:00 |
|---|---|---|---|
| 85 | `e42096c6` | `3bc0dd7c` | `362045cd` |
| 68 | `b887d261` | `589bcedd` | `786bedd6` |
| 167 | `74a0a06c` | `7a7a8359` | `7a7a8359` |
| 203, 67, 65, 71, 218, 86, 64c | as named | as named | as named |

Where they meet MB-08 (`r4/readings/shared.log`, each surfaces patch on this cut; `stack.log`,
MB-08 over their stack):

| row | files it shares with MB-08 | on MB-08 | MB-08 over it |
|---|---|---|---|
| 85 | `SheetContent.vue` | three-way clean | clean |
| 65 | `SheetContent.vue`, `sheet-motion.test.ts` | plain | clean |
| 71, 64c | `sheet/styles.css` | plain | clean |
| 67, 218, 86 | none | plain | clean |
| 68 | `SheetContent.vue`, `sheet/styles.css` | conflicts | one line by hand: row 68's `:data-flush` kept where MB-08 drops `:data-past-edge` |
| 203 | `detents/use.ts` | conflicts | the over-r203 cut: row 203's `springBack()` and its fade guard in `gone()`, with MB-08's `closing()`, `gone()` and `leave()` |
| 167 | `detents/use.ts` | conflicts | by hand: row 167's armed press, with MB-08's `takeOver()` moved into `beginDrag()` |

**Row 167 with MB-08.** Row 167 makes a press on the header's bare surface or the grip an armed
press, which becomes the drag only once it moves 6 px along the axis. MB-08's drag took the slide
over at the press. In the stack's merge:
- the take-over moves to `beginDrag()`, where the press becomes the drag;
- the hold covers an armed press too (`onPointerdown` holds the slide under any press). The box
  stays under the finger from the press until the press lifts or becomes the drag, and the drag
  starts from where the box held, so the point pressed stays under the finger;
- a press that lifts inside the slop is a tap. The hold ends with it and the open runs on: WebKit
  `ctl` at 150 above.

The engine's opening comment says so in the merged file. `sheet-travel.test.ts`'s "keeps the dim
a finger catches the sheet at while it slides in" presses the title and reads the slide held.
It then moves 10 px past the slop and back to the press point, and reads the dim there. The
stack's sheet and dialog folders: 174 passed in 26 files.

**Row 167's change to `sheet-detents.test.ts`:** agreed. The changed cell still reads both halves
of G-HS-3:
- a press on the header's bare surface takes no capture at the press, then takes it and drags
  once it moves 10 px;
- a press on a control in the header never arms, so it is never captured, moved or not.

No other reading is asked.

The surfaces lane's own cut of rows 68 and 167 over MB-08, if MB-08 lands first, would meet the
same two places; their LANDING offers it.

## The gates

**The exits gate's sheet cells** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`: the rise,
its presses on the close at open plus 120, 190, 250 and 400 ms, and the drag let go at speed and
at rest; one worker, no retries; `trees/sr4g`, a clone of `trees/sr4`, with the private Vite
cache's two files copied in untracked and a cache of its own per branch; `r4/gate.sh`;
`r4/readings/gate/`):

| engine | turn | build | cells | the 120 ms press | the rise's largest one-frame share |
|---|---|---|---|---|---|
| chromium-phone | c1 (07:18) | head | 3 passed | 20 of 20 in 23 taps | 0.144 |
| | | over row 203 | 3 passed | 20 of 20 in 35 taps | 0.099 |
| | | this cut | 3 passed | 20 of 20 in 24 taps | 0.099 |
| | c2 (07:24) | over row 203 | 3 passed | 20 of 20 in 30 taps | 0.099 |
| | | over the stack | 3 passed | 20 of 20 in 23 taps | 0.099 |
| | | head | 3 passed | 20 of 20 in 26 taps | 0.099 |
| webkit-phone | w1 (07:30) | over row 203 | the rise passed; the two drags skipped | 20 of 20 in 21 taps | 0.098 |
| | | head | the same | 20 of 20 in 20 taps | 0.103 |
| chromium-phone | c3 (08:16), at `237e9fa69` | head (`rel2`) | 3 passed | 20 of 20 in 28 taps | 0.103 |
| | | over row 203 (`mb5o`) | 3 passed | 20 of 20 in 25 taps | 0.099 |
| webkit-phone | w2 (08:25), at `237e9fa69` | over row 203 (`mb5o`) | the rise passed; the two drags skipped | 20 of 20 in 20 taps | 0.099 |
| | | head (`rel2`) | the same | 20 of 20 in 20 taps | 0.099 |

"20 of 20" counts the presses on time that hit the close and closed the sheet; the taps past 20
are the late ones the cell drops (`r2/taps.py`). The 190, 250 and 400 ms presses landed 20 of
20 in every turn of every build, and the rise kept one block size on every frame. WebKit skips
the drags by the spec's own rule (no touch drag in Playwright's WebKit). No cell failed, so there
was no failure to read against the head.

**The leave cells** (repin-leave's `lf`, `wait`, `kwait`, `reopen` and `early` on the detented
sheet, its page and probes unchanged, built at the head and over row 203, light and dark, normal
and reduced motion, 390 with touch; `r4/build-rl.sh`, `r4/run-rl.sh`; `r4/readings/rl/`):

| engine | build | `lf`: green; the event after a close at rest | `wait` | `kwait` | `reopen` and `early` |
|---|---|---|---|---|---|
| Chromium | head | 16 of 16; 378 to 395 ms (Reduce Motion 227 to 247) | 28 of 28 | 28 of 28 | 7 of 8 |
| Chromium | over row 203 | 16 of 16; 409 to 425 ms (223 to 247) | 28 of 28 | 28 of 28 | 6 of 8 |
| WebKit | head | 16 of 16; 386 to 401 ms (222 to 235) | 28 of 28 | 28 of 28 | 8 of 8 |
| WebKit | over row 203 | 16 of 16; 409 to 431 ms (220 to 229) | 27 of 28 | 28 of 28 | 5 of 8 |

`lf` is green where `leave-finished` comes one to three frames after the sheet's last painted
frame, with nothing on screen at the event; it was, in every cell. Every red cell is atlas's
400 ms cap, which the probes mirror, ending the route wait before the sheet's last painted
frame:
- `early` (a close 70 ms after the tap that opens, so the sheet leaves from part way in):
  - Chromium, the head, light: 407 against 411;
  - Chromium, over row 203, light and dark: 413 and 410 against 440 and 447;
  - WebKit, over row 203, light and dark: 405 and 406 against 435 and 436.
- `wait`, WebKit, over row 203, light: 407 against 414.
- `reopen`, WebKit, over row 203, light: the second close's wait ended at 404 against 406.

As in round 3, a cap of about 500 ends each of these on the sheet's own event. SITES.md has
atlas's figures.

## Units, typecheck, bytes

- **Units.** The sheet and dialog folders, two workers:
  - this cut over `49cc730ea`: 147 passed in 21 files (`r4/readings/unit-sheet-dialog-mb4.log`;
    round 3 read 144);
  - over the stack: 174 in 26.
  - Over `237e9fa69`, with the slider folder added since the slider rows are what moved
    (`r4/readings/head237.log`): the plain cut 195 passed in 29 files, over row 203 196 in 30,
    over the surfaces stack 224 in 34.
  - The whole suite was not run this round. Round 3 read it on its cut, and this round's
    changes are in two sheet modules and one test file.
- **Typecheck** (`vue-tsc --noEmit`, the source and then the test project, on this cut;
  `tsc-mb4.log`): the source passes. The test project reads the two errors the head reads in a
  tree with no `dist/`, both in `FourierField.smoke.test.ts`'s self-import of
  `@mkbabb/glass-ui/fourier-math`.
- **Bytes** (the package verifier's unpacked figure, the library built at each branch;
  `r4/bytes.sh`, `r4/readings/bytes.log`): the head 3,158,277, this cut 3,171,428, which is
  13,151 more. Round 3 read 11,850 for its cut on its own base; the hold's pointers and
  `playPath` are the rest. LANDING.md has the ratchet.
- **Declarations**: above, under S4.

## Not run

- iOS Safari, an iPhone, an iPad, Firefox: no device. Every engine reading is Playwright's
  headless Chromium or WebKit.
- Two real fingers on glass, and a finger in WebKit: the second pointer is a CDP touch in
  Chromium and a scripted pointer in WebKit.
- A press whose `pointerup` never reaches the window (a native `<select>` popup opened by the
  press) holds the open until that pointer's next `pointerup` or `pointercancel`. Not read, as in
  round 3.
- The `refuse` and `rev` groups in WebKit this round; round 3 and its critic read them on round
  3's cut, whose code there this round does not change.
- After the head moved to `237e9fa69`: the critic's cells, the press and freeze cells, the
  `refuse`, `rev` and `sideref` groups, the leave cells, the typecheck, the declarations and the
  bytes. They ran over `49cc730ea` on the same MB-08 code; the units and one gate turn per engine
  ran over `237e9fa69`.
- The surfaces lane's rows 85 and 68 as they stood at 08:00, in a browser.
  `rows/49cc730ea/mb-08.over-surfaces.patch` applies plain over them too (branch `mb4s2`, tree
  `26690848`), and the sheet and dialog units pass there, 176 in 26 files
  (`r4/readings/stack2.log`); over `237e9fa69` the new cut's units pass 224 in 34 with the
  slider's. The browser cells and the gate ran on the stack of 06:55.
- A consumer's own page: atlas, Home Assistant and keyframes.js are read from their code and
  through copies of their sheets on the witness pages.

## Runs, and what was stopped

No run was refused or stopped by the guard. Every guarded run of this round ended with exit 0
(the guard's log, 06:51 to 08:28), except one:
- The first `r4/bytes.sh` (08:07:05) stopped itself before building, exit 9, "not clean":
  `r4/shared.sh` had used `git apply --cached -3`, and on a patch that fails, that writes the
  files the patch creates into the tree. It left three untracked test files in `trees/sr4` at
  07:56:39 (`sheet-drag-tracking`, `sheet-flush`, `sheet-refused`). They were removed,
  `shared.sh` became `--check -3`, and both ran again (08:07:37, 08:07:33). The typecheck and
  declaration readings were taken before 07:56 and did not see them.

Waits and one-offs:
- The two Chromium leave runs (07:44:36 to 07:54:45) ran past the Bash tool's 600 s and finished
  in the background. The WebKit leave run took the WebKit lock at 07:54:59.
- The WebKit gate turn at `237e9fa69` (w2) waited for the WebKit lock from 08:20 and started at
  08:25:14.
- One Chromium side-sheet cell on `mb4` ended on 0.35: its drag was let go short ("The rest of
  MB-08 on this cut", above); three more runs sprang back to 307.2 on round 3, this cut and over
  row 203.
- `release/11.2.0` moved at 08:01, mid-round ("The base"). The cuts were made again over it,
  and the units and one gate turn per engine read again; the other browser readings were not.

## The trees

Removed at 08:24 and 08:28 by `r4/reclaim.sh`, once each, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`; none was refused:
- `trees/sr4` (35M, the archive and every branch named above) and `trees/sr4g` (22M, the gate's
  clone);
- `trees/sr4-dist` (16M), `trees/sr4-rl` (6.5M) and `trees/sr4-dts` (2.4M), the builds;
- the gate's private Vite caches `trees/.sr4-vite-rel`, `-mb4`, `-mb4o`, `-mb4s`, `-rel2` and
  `-mb5o` (10M each).

The branches' trees can be rebuilt from the patches: `rows/` over `237e9fa69`, `rows/49cc730ea/`
over `49cc730ea`, each with the surfaces lane's patches named in LANDING.md. The other folders
under `trees/` are earlier rounds' and the critics', and were left.

## Running it again

Round 4's tools are in `r4/` and write to `r4/readings/`. Every git call that changes a tree goes
through `t()` in `r4/lib.sh`, which runs `git -C` only on `trees/sr4` or `trees/sr4g` after
checking each is its own root. Every browser run goes through the guard, WebKit under
`--exclusive webkit`, one at a time.

- `r4/setup.sh`: `trees/sr4` from a `git archive` of the head, round 3's MB-08 on it (`mb3`).
  `r4/over203.sh`: `r203`, `mb3o`, `mb4o`. `r4/stack.sh`: `st`, and MB-08 over it three-way
  (`mb4s`, then merged by hand). `r4/cut.sh`: the patches written and checked in a private index.
  `r4/shared.sh`: each surfaces patch on MB-08.
- `r4/red.sh <tests-branch> <source-branch> <file> [name]`: a test file over another branch's
  `use.ts` and `travel.ts`. `r4/critic-cells.sh <branch>`: the critic's two cells as written.
- `r4/build.sh rel,mb3,mb4,mb4o,mb4s` and `r4/run.sh <engine> <port> <out> <groups> <labels>`
  (the critic's probe, or `PROBE=r4/probe.mjs` for the added `sideref` group; `TWOTOUCH=1` for
  the two-finger cells); `python3 -I r4/freeze-sum.py`, `r4/hold-sum.py`, `critic3/sum.py` and
  `critic3/sum203.py` print them.
- `r4/gatetree.sh` and `r4/gate.sh <project> <tag> <labels...>`; `python3 -I r2/taps.py`.
- After the head moved: `r4/head237.sh` (`rel2`, `mb5`, `r2032`, `mb5o`, `st3`, `mb5s`, each
  checked against its old branch, then the units), `r4/cut5.sh` (the cuts over `237e9fa69`, the
  old ones moved to `rows/49cc730ea/`, every apply checked), `BR=mb5 r4/shared.sh`,
  `H=rel2 M=mb5 O=mb5o r4/others.sh`, and `r4/gate5prep.sh` before `r4/gate.sh` on `rel2` and
  `mb5o`.
- `r4/build-rl.sh` and `r4/run-rl.sh <label> <engine> lf,wait,kwait,x`; `python3 -I
  tools/sum-rl.py`.
