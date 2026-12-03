
## Round 8 of the cure: the critic (2026-12-01)

Critic: claude-opus-5-5. I did not write the cure. This seat started on 2026-11-29 and was
stopped at the owner's pause at 22:40, part way through its WebKit lanes. It resumed on
2026-12-01 at 11:17. The WebKit lanes it had finished before the pause (22:32 to 22:39) are
kept and marked below; the rest were run again or for the first time.

The brief this seat was handed is the seventh round's. The record has moved on to its eighth
round, which keeps the seventh round's two patches and answers the seventh round's critic. So
I read the eighth round's `cure.patch` against both: what the seventh round's brief asks of
(A), and the seventh round's critic's two items and eight notes.

What I read:

- ROOT.md's eighth round (lines 12 to 693) and its seventh (694 to 1614) in full, and this
  file from round 6 on, the build's round-8 gate section included;
- `cure.patch` (sha256 `6bc97806…91e5`, 20 files) and `slide.patch` (`f2b57944…ee09`,
  9 files), the hashes the record names. Against `cure-round7.patch` three files differ, as
  the record says: `SheetContent.vue`, `sheet-motion.test.ts` and `exit-clock.test.ts`;
- NOTE-atlas.md.

I read the consumers read-only:

- atlas. sci-report's `origin/master` (`bbcbd503`, 2026-09-23) holds none of `FilterPanel.vue`,
  `EntityDetail.vue`, `DataDialog.vue` or `GlossaryDialog.vue`, so I read them on the live line
  (`~/Programming/.u-build/lv-atlas`, `u/lv-atlas` at `13f7c6e`, 2026-11-30). That line still
  pins glass 10.1.0.
- Home Assistant. `hassio-config`'s `origin/master` (`a820751bb`, 2026-07-05) has no
  `tiles/sheet.ts`, so I read `master` (`bce3eb5e1`).
- keyframes.js (`67654b86`), value.js (`b447e4304`), fourier-analysis (`8fa4188`), daraksha
  (`b32d598`) and gaggle (`648b2b05`) at `origin/master`. value.js's picker drawer and
  daraksha's two sheets slide and have no detents; fourier-analysis and gaggle mount no Sheet.

I changed no source on any branch and staged nothing.

### Verdict: holds after fixes

These hold on my trees, in Playwright's Chromium headless shell 149.0.7827.55 and its WebKit
26.5:

- **The page holds by touch.** By a finger in Chromium, upright (390x844) and sideways
  (844x390), every non-modal surface holds the page on the cure and on 11.1.2 with it: the
  Select, the dock's Select, the menus, the popovers and both drawers. On 11.1.1 a swipe on or
  beside each of them moves the page by 41 to 310 px. Their lists still scroll. In WebKit,
  opened by a tap, every non-modal surface takes the root lock, and the Select, the dock's
  Select, the menus and the popovers lay their layer; under WebKit's own scrolling (the wheel
  lane) the page holds beside and on each of them, where 11.1.1 moves it by 40 to 220 px, and
  their long lists still scroll. On 11.1.1 a tap beside a popover leaves it open in WebKit; on
  the cure it closes.
- **The exits.** On the cure and on 11.1.2's head with it, every Sheet's last frame shows
  0.00 % of it and the open's first frame none, in both engines, where 11.1.1 shows up to
  8.90 % and 42 px or 20 px. No detented scrim is cut on a close, and one WebKit open in 25
  steps (note 3), where 11.1.1 cuts every one.
- **The refused close.** keyframes.js's rail folds to its 42 px strip with its grip in reach,
  Home Assistant's held sheet runs to 0 under its 0.28 dim, which takes the click, and
  keyframes.js's upright sheet is gone in about 560 ms with no frame rising, as on 11.1.1, on
  both bases and in both engines.
- **The dim while the host moves its ladder during the open** (the seventh round's critic's
  item 1). In both engines, on the cure and on 11.1.2 with it, the dim at the write stands one
  frame with the box and goes on, and rests at the law. My own lane, which lowers the ladder
  twice, lowers and raises it, and closes or reopens while the floor travels, reads no cut and
  no rise after a close.
- **The frost sampler in WebKit** (the seventh round's critic's item 2). The sampler and the
  plate stand at 0 px on the open's first frame and the close's last, with their leading edges
  within 0.1 px on every frame.
- **The lock's sides**, right to left and left to right, in both engines.
- **The ring room** (G-4): a body wider than the sheet does not move sideways and its focus
  ring stays whole, in both engines.
- **The merge notes.** I built the merged tree the notes describe, on 11.1.1 and on 11.1.2's
  head, with repin-leave's current patches. Each typechecks, and the sheet, dialog, popover,
  menu, select, overlay and exit-clock suites pass on each.

Where the patch applies:

- alone, to `v11.1.1` (`82d8691c8`) and to `release/11.1.2` at its head, `697e7b750`, which the
  record did not read (it read `980ecba68`; `697e7b750` adds specular);
- beside dock-frames' and repin-ink's patches, as below.

One item blocks:

1. **The floor is not brought to a ladder the host lowers while the sheet leaves.** Opened
   again before it has gone, a modal sheet rests at its new lowest rung under 55 % of its dim
   (0.225 for the law's 0.412) and keeps that floor for the whole open. Brought to 0 while it
   stays open, its dim then goes to 0 over a page still held, and a side plate slides wholly
   past its edge, out of reach. That is what the seventh round kept the floor from doing.
   11.1.1 rests at the law. The cure is one line, read below in both engines.

### What I ran

Trees under `trees/`, each a `git archive` less `docs/`, `tests/docs/` and `tests-visual/`
(the scratch ones hold only `src` and `tests`), with `node_modules` linked from the main
checkout:

- `c8-plain`: `82d8691c8` as it is;
- `c8-cure`: it with `cure.patch`;
- `c8-1112`: `release/11.1.2` at `697e7b750` with `cure.patch`;
- `c8-fixb`: `c8-cure` with the one line of the cure below, from a fresh archive;
- `c8-p1112`: `697e7b750` as it is, for the half-rate exits (note 2);
- `c8-m11` and `c8-m12`: `82d8691c8` and `697e7b750` with `cure.patch`, then repin-leave's
  patch, merged by `harness/merge-c8.py` as the record's notes say;
- scratch: `c8-comb` (the application checks), `c8-v` (fresh patched archives against the
  trees), `c8-merge` (the same merge by hand, equal to `c8-m11`), `c8-s11` and `c8-s12`
  (`slide.patch`'s application), and `c8-fix` (the first trial, `src` and `tests` only).

I checked today that `c8-cure`'s and `c8-1112`'s `src` equal a fresh archive with
`cure.patch`, file for file. Every heavy run went through the guard, one at a time; the
WebKit ones held the WebKit lock. No run was refused or stopped by the guard. Free disk read 42 to 48 GB, and the zone 2.0 to 3.5 million elements.

| What | How | Result |
|---|---|---|
| application | `harness/combine-c8.sh`, `patch -p1 -F0 -N` on `src`, `tests`, `scripts` and one `tests-visual` file of `82d8691c8` and `697e7b750`; lanes' patches copied and hashed in `logs/c8/lane-patches.sha` (11:20 today) | `cure.patch` alone: rc 0 on both; on `697e7b750` 13 hunks at an offset in the four files the record names (`logs/c8/apply-1112-verbose.log`). Note 1 for the lanes |
| merge notes | `merge-c8.py` on `c8-m11` and `c8-m12`, `vue-tsc --noEmit -p tsconfig.src.json`, then the sheet, dialog, `_shared`, popover, menu, select and exit-clock suites | tsc rc 0 on both; 234 of 234 tests on 11.1.1, 237 of 237 on 11.1.2 (`logs/c8/tsc-c8-m1*.log`, `vitest-c8-m*.log`, `vitest-c8-merge.log`) |
| `slide.patch` | `patch --dry-run` over `cure.patch` on `697e7b750`, and over `c8-fixb`'s `src` | applies on `697e7b750`; over the cured floor one `SheetContent.vue` hunk fails (the block it removes) |
| the patch's tests on 11.1.1 | `logs/c8/bite-plain.log` (before the pause) | 10 of 25 in `sheet-motion` and `exit-clock` fail, both exit-clock tests among them (the seventh critic's note 4 is answered); the raised-ladder test passes on 11.1.1, as the record says |
| the witness | `harness/c8-leave-lower.test.ts`, copied into each tree's `tests/c8/` | fails both arms on `c8-cure` and `c8-1112`; passes on `c8-plain` and `c8-fixb` (`logs/c8/leave-lower-*.log`) |
| the trial | `c8-fixb`: the witness, the sheet, dialog and exit-clock suites, tsc | 117 of 118, the one failure `dialog-dismiss`'s scan of `demo/` on every built tree; tsc rc 0 |
| `critic-c8.mjs floor` | my lane: a modal detented sheet whose host moves its ladder around the open and the close (`critic-c8/Critic.vue`, `?c8=1&c=floor`), nine cells, two runs, both engines, four trees | the blocking item; the rest under "Checked and holding" |
| the record's lanes | `critic-q7.mjs` edge, refit, strip, lands; `witness-r8.mjs` halo, held; `exits.mjs`; `witness-r7.mjs rtl`; `probe.mjs` | as the verdict says, read out under "Checked and holding" |
| `extra-c8.sh`, `extra2-c8.sh` | `witness-r6.mjs sheet` (the ring room by touch, focus and wheel) in both engines; the detented exits again in WebKit on `c8-cure`, `c8-p1112`, `c8-1112` and `c8-cure` again. I stopped `extra-c8.sh` myself while it waited 10 minutes for the WebKit lock, ran its Chromium step alone, and put its WebKit steps under one hold of the lock (`extra2-c8.sh`, 13:11 to 13:17) | the ring room as G-4 states it, in both engines; the detented exits at full rate on all four trees (note 2), 11.1.2's head without the cure cutting its scrims as 11.1.1 does, and one WebKit open on the cure stepping its scrim (note 3) |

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
| bottom (`leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| bottom | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right (`side-leave-lower-reopen`) | chromium | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |
| right | webkit | 0.412; 0.412 | **0.225, past-edge; 0.225, past-edge** | **0.225, past-edge; 0.225, past-edge** | 0.412; 0.412 |

Each cell gives the dim at rest in each run, and `past-edge` where the plate still carries it.
The box rests at its rung on every tree (253 px at the foot, 432 px at the right). WebKit's
plain, cure and c1112 columns are from before the pause; the rest are today's.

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

**Witness.** The test above as one more of `sheet-motion.test.ts`'s floor tests, red on the
current patch in both arms and green on 11.1.1 and with the line; and the floor lane's two
`leave-lower-reopen` cells, which on the trial rest at the law with `data-past-edge` off in
both engines, with their largest step between two frames no larger than the cure's other
cells'. Over the cured floor, `slide.patch`'s first `SheetContent.vue` hunk (the floor block
it removes) no longer applies, so it is cut again.

### Checked and holding

- **The floor's other cells** (`critic-c8.mjs floor`, both engines, two runs, on 11.1.1, the
  cure, 11.1.2 with it and the trial). The host lowers the ladder twice in the open, lowers it
  and then raises it with its model at 1 (Home Assistant's `fit` when a body loaded on demand
  outgrows the lower rung), closes 80 or 200 ms after a lowering while the floor still
  travels, reopens mid-exit after such a close, lowers a right sheet at its 8th frame, and
  lowers one under reduced motion. Every one rests at the law with `data-past-edge` off, cuts
  nothing and rises at no frame after a close. 11.1.1 cuts its 0.28 dim at the unmount in both
  close cells. The cure's largest change between two frames is 0.02 to 0.079 in Chromium and
  0.039 to 0.068 in WebKit, against 11.1.1's 0.013 to 0.067, leaving out the side cell's close
  in Chromium's software lane (note 3) and one WebKit run that dropped a frame in which the
  box fell 80 px (0.115). That is the ramp's own pace, which the record states: where the box
  rises fast through the ramp the dim follows it (in the lowered-then-raised cell, 0.231,
  0.265, 0.312, 0.391, 0.454 as the box goes from 213 to 333 px).
- **The dim when the host moves its ladder during the open** (`critic-q7.mjs refit`, the
  seventh round's critic's item 1). In both engines, on the cure and on 11.1.2 with it, the dim
  stands one frame at the write with the box and goes on, and every run rests at the law. Two
  runs of 24 read a larger change some frames after the write: 0.092 in WebKit, where the box
  moved 55 px in that frame, and 0.105 in Chromium, whose lane keeps no frame series. Both are
  on 11.1.2 with the cure, and both read as frames the engine dropped, not as the floor.
- **The frost sampler under the slide past the edge** (`critic-q7.mjs edge`, `witness-r8.mjs
  halo`, the seventh round's critic's item 2). In both engines the plate and the sampler show 0
  px on the open's first frame and the close's last, three runs of each cell, and their
  leading edges are never more than 0.1 px apart. One Chromium run of `left-det` on the cure
  reads a scrim "vanishing" from 0.101 in the frame where the plate fell 409 px: note 3.
- **The refused close** (`witness-r8.mjs held`). On the cure and on 11.1.2 with it, in both
  engines, the rail folds to its 42 px strip with its grip in reach; Home Assistant's held
  sheet runs to 0 under its 0.28 dim, which takes the click and acts on nothing; and
  keyframes.js's upright sheet is gone 545 to 566 ms after the release with no frame rising.
  Each matches 11.1.1 cell for cell.
- **The strip and the late act** (`critic-q7.mjs strip`, `lands`). As limits 24 and 19 state
  them: on the close's first frame the rail steps from 42 px to 19 px in Chromium and 20 px in
  WebKit and slides out; the held sheet's 0.28 dim goes in the frame it unmounts, as on 11.1.1.
- **G-2 and the inset drawer** (`exits.mjs`, every cell and route). On the cure and on 11.1.2
  at `697e7b750` with it, in both engines, the open's first frame shows 0 px and the last
  frame 0.00 % of every sheet, and no detented scrim is cut on a close. 11.1.1 shows 42 px
  and 4.17 % on the side detented sheets, 20 px and up to 7.44 % (Chromium) and 8.90 %
  (WebKit) on the inset ones, and up to 3.32 % on the other sheets, and cuts the tall and
  side detented scrims. In
  WebKit three of 11.1.1's scrim taps leave the sheet open; the cure closes each. The side
  detented sheets' falls of 0.27 to 0.43 of the plate in Chromium are the software lane's
  dropped frames (limit 11). 11.1.2's head without the cure (`c8-p1112`, WebKit, the detented
  cells) reads as 11.1.1: 4.17 % of each side sheet on its last frame, and the tall and side
  scrims cut. So the witness bites on 11.1.2's base too. Of the 25 side detented modal opens
  on the cured trees in WebKit, one stepped its scrim (note 3).
- **The lock's sides** (`witness-r7.mjs rtl`). In both engines, both directions, the centre
  stays at 632.5 px with 15 px on the bar's side; 11.1.1 moves it to 640.
- **The page by touch** (`probe.mjs`). In Chromium by CDP touch at 390x844 and 844x390, on the
  cure and on 11.1.2 with it, every non-modal surface holds the page on, in and beside it,
  with the root hidden while it is open and the layer laid under the Select, the dock's
  Select, the menus and the popovers; the long lists scroll; every modal surface holds, as on
  11.1.1. One cell differs by run, not by tree: sideways, the probe's swipe "beside" the
  detented sheet lands on its header once the sheet is at full height, and whether that drag
  closes it varies from run to run (it closed on 11.1.1 and on 11.1.2 with the cure in this
  run, on the cure in the sixth round's, and on none in the fifth's and seventh's). Where it
  closes, the next swipe moves the page the close has let go, as it should. In WebKit, by a tap
  (`webkit-touch`; Playwright's WebKit has no touch move), every non-modal surface on the cure
  holds the root while it is open, and the Select, the dock's Select, the menu and the popover
  lay their layer; on 11.1.1 none does, and a popover stays open after a tap beside it. Under
  WebKit's own scrolling (`webkit-wheel`, opened by a tap, swept by the wheel), the page holds
  on and beside every non-modal surface on the cure, and the long lists scroll; on 11.1.1 the
  page moves 40 to 220 px.
- **The ring room** (`witness-r6.mjs sheet`, G-4, which the seventh round's critic did not
  read in a browser). The harness's detented sheet holds a body 10 px wider than itself, with
  and without the `scroll` arm, and with and without a consumer's own padding. In Chromium,
  swiped sideways by a finger, tabbed to its edge and turned by the wheel, the body moves
  10 px on 11.1.1 in all four cells and 0 on the cure, and the focus ring at its edge is whole
  on the cure in all four, where 11.1.1 cuts it unless the consumer pads the body. A script
  can still set the cure's body 10 px across, as the record says of any `overflow: hidden`
  box. atlas's drawer body (`g4atlas`) reads as the sixth round's table, cell for cell: the
  child's range 12 px on 11.1.1, 8 on the cure and 0 with atlas's override, and its inline end
  past the clip by 12, 8 and none. The strip and chord cells read as that round's too. In
  WebKit, whose touch only taps, the body tabbed to its edge and turned by the wheel: the
  unpadded body moves 10 px under the wheel on 11.1.1 and 0 on the cure, the padded one has
  no range on either (WebKit counts the padding into its width), and the ring is whole on the
  cure in all four cells, where 11.1.1 cuts it on the unpadded body. `g4atlas`, the strip and
  the chord read as in Chromium and as the sixth round's, cell for cell; WebKit's chord keeps
  the sheet open under the script's layer, as that round read it.
- **The merge notes.** The six hunks fail as the notes say, with repin-leave's current
  patches as with the 18:48 ones. Resolved as written (`harness/merge-c8.py`), the merged tree
  typechecks on both bases and its sheet, dialog, popover, menu, select, overlay and
  exit-clock suites pass: 234 of 234 tests on 11.1.1 and 237 of 237 on 11.1.2. The notes leave
  two things to the reader, and the merged tree takes them as repin-leave has them: the rest of
  `PopoverContent.vue`'s template hunk (the content's ref, its `reference` and `inert`, and the
  three handlers) and the frost sampler inside repin-leave's `display: contents` root, where it
  stays the plate's sibling.
- **The laws.**
  - Nothing changes instantly: no lane reads a cut the cure adds, apart from limit 24's step,
    which the record states, and note 3's two readings: the dim with the plate on a dropped
    frame, and one scrim step at an open, under 11.1.1's step on every open.
  - No masking fallback: the floor is one rule in `SheetContent.vue`; the blocking item is a
    gap in that rule, not a second path.
  - At the root: the hold is keyed to the input in `outside.ts`, and the lock lives in
    `root-scroll-lock.ts`.
  - No sideways scroll: the ring room's body does not move sideways by a finger, the wheel
    or a focus move on the cure (in WebKit, the wheel and the focus move). The 8 px range
    atlas's body keeps without
    its override is the record's own reading, and NOTE-atlas.md asks atlas to keep it.
- **The patch's src comments** carry no internal ids, and the register lint is clean on the
  patch's added src lines, on ROOT.md's eighth round, on this file's round-8 gate section and
  on NOTE-atlas.md.
- **atlas.** FilterPanel and EntityDetail are non-modal sheets at the foot on a phone, so the
  floor's dim and its side slide cannot reach them, and the blocking item cannot either. The
  data viewer and glossary are modal with one rung, `[1]`, so their floor is 1 whatever
  happens. atlas's live line pins glass 10.1.0, and NOTE-atlas.md moves the slide to 11.2.0
  as the brief asks.

### Notes (not blocking)

1. **The lanes' patches have moved since the record's copies** (`logs/c8/lane-patches.sha`,
   copied at 11:20 today). dock-frames' `cure-11.1.2.patch` is now `ed2e5cf3…` (20:59), and it
   has a release variant, `cure-release-11.1.2.patch`, `e1d25aca…` (21:09). repin-leave's are
   `481f0d74…` and `2da5a406…` (21:06). With these:
   - dock-frames' `cure-11.1.2.patch` fails two hunks of its own on `697e7b750`
     (`button/styles.css`, `slider/styles.css`), with or without `cure.patch`; its release
     variant applies there beside `cure.patch` in either order and gives the same tree;
   - repin-ink's is in `697e7b750` already, and on 11.1.1 it applies beside `cure.patch` in
     either order with the same tree;
   - repin-leave's two patches fail the same six hunks in four files, in each order and on
     each base, and the merge notes resolve them (above).

   The record's "Applying it" names `980ecba68` as 11.1.2's head and the 16:08 and 18:48 copies.
   Name `697e7b750` and the copies read.
2. **WebKit's detented exits on 11.1.2's head.** In the 11:30 `exits.mjs` run on `c8-1112`,
   WebKit painted six of its seven detented exits at half rate: 23 or 24 frames over the same
   750 to 800 ms in which `c8-cure` painted 45 to 47, with falls of 0.198 a frame. The extra
   run read the seven cells again from 13:12 to 13:17 under one hold of the lock: `c8-cure`,
   `c8-p1112`, `c8-1112` and `c8-cure` again each paint 44 to 48 frames, with falls of 0.098
   to 0.15. The half rate was the moment, not the tree.
3. **The dim on a dropped frame, and one step at an open.** The ramp takes the dim from the
   law to 0 over the last part of a close, about twice as fast as 11.1.1's law moves. So where
   Chromium's software lane drops frames on a 1008 px side plate at 1440 (limit 11), the dim
   drops with them. One run of `left-det` reads 0.101 to under 0.02 in the frame the plate
   fell 409 px, and my side cell's close reads changes of 0.158 and 0.188 where the plate fell
   222 and 258 px (11.1.1: 0.041 and 0.067). The frames lane on the GPU lane (round 7) reads
   no such fall. And in WebKit, one of the 25 side detented modal opens on the cured trees
   (`right-det`, the close route, the extra run's first `c8-cure` pass, whose route dropped
   two frames) stepped its scrim from under 0.02 to 0.141 on one frame, 7 ms after the last.
   That is the third round's one Chromium step (0.353, cause not known) in the other engine.
   11.1.1 steps 0.28 on every such open and close, and 11.1.2's head does too. Limit 11
   should name the dim with the plate, and this step in both engines.
4. **`slide.patch`, for 11.2.0.** It applies over `cure.patch` on `697e7b750`. Over a
   `cure.patch` with the blocking item cured, its first `SheetContent.vue` hunk fails (1 of 7)
   and it must be cut again. Limit 29 (the dim steps by 0.033 to 0.176 at a rung written
   during the open) is a cut under the owner's first law; 11.2.0 should cure it, as the record
   says, not state it. Once it carries the floor, it carries this round's item too. Round 7's
   critic's note 8 (the box held 3 to 7 frames on a 30 or 50 ms answer) stands.
5. **ROOT.md's merge notes** say nothing in `cure.patch` reads the plate's siblings, and none
   of its added source lines does. On the merged tree the frost sampler sits inside
   repin-leave's `display: contents` root after the plate, so its anchor, which looks back in
   tree order, still finds the plate. I read that in the source, the typecheck and the units,
   not in a browser.

### Not run

- **The iPhone gate.** No iPhone, no Safari, no iPad, no touch laptop, no Android and no
  Firefox. Every engine here is Playwright's: its Chromium headless shell 149.0.7827.55 and
  its WebKit 26.5. In WebKit a touch can only tap, so the swipes there are the wheel's.
- **The late hosts, the settle cell, the turn, re-aim, frames, stall and 4x CPU lanes.** The
  cure's engine is 11.1.1's file and the floor moves only the dim and the side plate's slide
  past its edge, which none of those cells reads apart from the dim; the record's eighth-round
  readings of `hist` and `settle` stand.
- **A merged tree in a browser.** The merge notes are read by the typecheck and the units
  only.
- **The floor lane on the GPU lane**, for note 3.
- **No consumer page.** Home Assistant's fitted sheet, keyframes.js's rail and upright sheet
  and atlas's sheets were read through the cells shaped like them.
- **The full unit suite.** I ran the focused suites above, not the whole suite on any tree.

### My trees

None is deleted. The permission check refused the removals I asked for, `rm -rf` of four
read trees in one command and then of `trees/c8-merge` alone, and I did not try another way.
Every reading here is taken from them, so each can go now, with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. Together they come to about 190 MB:

| Tree | Size | What it held |
|---|---|---|
| `c8-plain` | 15 MB | `82d8691c8`, built |
| `c8-cure` | 15 MB | it with `cure.patch`, built |
| `c8-1112` | 15 MB | `697e7b750` with `cure.patch`, built |
| `c8-fixb` | 15 MB | `c8-cure` with the trial line, built |
| `c8-p1112` | 12 MB | `697e7b750`, built (note 2) |
| `c8-m11`, `c8-m12` | 12 MB each | the merged trees |
| `c8-merge` | 12 MB | the hand merge, equal to `c8-m11` |
| `c8-comb` | 29 MB | the application checks' bases and scratch |
| `c8-v` | 20 MB | fresh patched archives for the tree checks |
| `c8-fix` | 11 MB | the first trial, `src` and `tests` |
| `c8-s11`, `c8-s12` | 9 MB each | `slide.patch`'s application checks |

The harness files I added or changed are in `harness/`, the logs in `harness/logs/c8/` and the
data in `harness/data/c8/`:

- `critic-c8.mjs` with `critic-c8/` (the floor lane and its page), and `c8-leave-lower.test.ts`
  (the witness);
- `build-c8.sh`, `builds-c8.sh`, `batch-c8.sh`, `chain-c8.sh`, `run-c8.sh` and `extra-c8.sh`;
- `combine-c8.sh` and `merge-c8.py`;
- `summarize-c8.py`, which prints every table here from `data/c8/`.
