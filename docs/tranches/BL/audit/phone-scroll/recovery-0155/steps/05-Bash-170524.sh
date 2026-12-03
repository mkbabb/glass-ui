cat >> /private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/verify8-draft.md <<'EOF'

### Checked and holding

- **The floor's other cells** (`critic-c8.mjs floor`, both engines, two runs, on 11.1.1, the
  cure, 11.1.2 with it and the trial). The host lowers the ladder twice in the open, lowers it
  and then raises it with its model at 1 (Home Assistant's `fit` when a body loaded on demand
  outgrows the lower rung), closes 80 or 200 ms after a lowering while the floor still
  travels, reopens mid-exit after such a close, lowers a right sheet at its 8th frame, and
  lowers one under reduced motion. Every one rests at the law with `data-past-edge` off, cuts
  nothing and rises at no frame after a close. 11.1.1 cuts its 0.28 dim at the unmount in both
  close cells. The cure's largest change between two frames is 0.038 to 0.079 in Chromium and
  0.046 to 0.064 in WebKit, against 11.1.1's 0.013 to 0.05. That is the ramp's own pace, which
  the record states: where the box rises fast through the ramp the dim follows it (in the
  lowered-then-raised cell, 0.231, 0.265, 0.312, 0.391, 0.454 as the box goes from 213 to
  333 px).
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
  frame 0.00 % of every sheet, and no detented scrim is cut. 11.1.1 shows 42 px and 4.17 % on
  the side detented sheets, 20 px and up to 7.44 % (Chromium) and 8.90 % (WebKit) on the inset
  ones, and up to 3.32 % on the other sheets, and cuts the tall and side detented scrims. In
  WebKit three of 11.1.1's scrim taps leave the sheet open; the cure closes each. The side
  detented sheets' falls of 0.27 to 0.43 of the plate in Chromium are the software lane's
  dropped frames (limit 11).
- **The lock's sides** (`witness-r7.mjs rtl`). In both engines, both directions, the centre
  stays at 632.5 px with 15 px on the bar's side; 11.1.1 moves it to 640.
- **The page by touch** (`probe.mjs`). CHROMIUM_PROBE_LONG In WebKit, by a tap
  (`webkit-touch`; Playwright's WebKit has no touch move), every non-modal surface on the cure
  holds the root while it is open, and the Select, the dock's Select, the menu and the popover
  lay their layer; on 11.1.1 none does, and a popover stays open after a tap beside it. Under
  WebKit's own scrolling (`webkit-wheel`, opened by a tap, swept by the wheel), the page holds
  on and beside every non-modal surface on the cure, and the long lists scroll; on 11.1.1 the
  page moves 40 to 220 px.
- **The ring room** (`witness-r6.mjs sheet`, G-4). G4_LINE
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
    which the record states, and note 3's software lane.
  - No masking fallback: the floor is one rule in `SheetContent.vue`; the blocking item is a
    gap in that rule, not a second path.
  - At the root: the hold is keyed to the input in `outside.ts`, and the lock lives in
    `root-scroll-lock.ts`.
  - No sideways scroll: G4_LAW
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
2. **WebKit's detented exits on 11.1.2's head.** HALF_RATE
3. **The dim on a dropped frame in Chromium's software lane.** The ramp takes the dim from
   the law to 0 over the last part of a close, about twice as fast as 11.1.1's law moves. So
   where that lane drops frames on a 1008 px side plate at 1440 (limit 11), the dim drops with
   them. One run of `left-det` reads 0.101 to under 0.02 in the frame the plate fell 409 px, and
   my side cell's close reads changes of 0.158 and 0.188 where the plate fell 222 and 258 px
   (11.1.1: 0.041 and 0.067). The frames lane on the GPU lane (round 7) reads no such fall.
   Limit 11 should name the dim with the plate.
4. **`slide.patch`, for 11.2.0.** It applies over `cure.patch` on `697e7b750`. Over a
   `cure.patch` with the blocking item cured, its first `SheetContent.vue` hunk fails (1 of 7)
   and it must be cut again. Limit 29 (the dim steps by 0.033 to 0.176 at a rung written
   during the open) is a cut under the owner's first law; 11.2.0 should cure it, as the record
   says, not state it. Once it carries the floor, it carries this round's item too. Round 7's
   critic's note 8 (the box held 3 to 7 frames on a 30 or 50 ms answer) stands.
5. **ROOT.md's merge notes** say the frost sampler and the scrim need not be found from the
   plate's siblings in `cure.patch`. On the merged tree the sampler sits inside repin-leave's
   `display: contents` root beside the plate, so the anchor still resolves. I read that by
   the typecheck and the units only, not in a browser.
EOF
echo ok