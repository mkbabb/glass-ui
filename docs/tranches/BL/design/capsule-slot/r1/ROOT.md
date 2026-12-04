# The capsule slot: build, round 1

Build seat, round 1, 2026-12-04 (this Mac's clock). Row M-26. The design is `DESIGN.md` and `mock.html` beside this file, with the orchestrator's calls of 09:07. This file covers the build, each reading and what was not run. `LANDING.md` has the patch and what it stacks with; `SITES.md` has the notes for the invitation and the tracker.

## The base

- `release/11.2.0` at `908a3d985`, read with `git -C ~/Programming/.glass-release-1120` at the start of the round and again at its end. The head did not move.
- GM-12 is not in that head. It is read from `design/dock-rail/rows/GM-12.patch`, sha256 `4fea6c252047af3b51ffa189f2a13ad8384e073217723912ebe625dc46935696`, copied to `readings/GM-12.as-read.patch`. At the end of the round the dock-rail file had the same sha256 (mtime 09:17).
- `tools/tree.sh` made two trees, each a `git archive` of `908a3d985` with docs/ left out, made its own git root, with node_modules a link to the main checkout's:
  - `trees/base`: the archive (`54caf2f`), then GM-12 applied and committed (`632d342`).
  - `trees/build`: the same (`15b1b45`, `db82b39`), with this row's change in its working tree.
- `rows/M-26.patch` is the build tree's working tree against `db82b39`: src, tests and demo, with the witness page and its build output left out. It is cut through a scratch index, so neither tree's own index is written. `git -C trees/base apply --check` passes. A re-cut at the end of the round was byte-identical.
- Both trees were deleted once their readings were taken (`~/.dev-logs/disk-reclaim/DELETED.tsv`).

## The build

`rows/M-26.patch`: 12 files, +1134 −39, 46 hunks.

**The surface.** It adds:

- a `#capsule` slot;
- one token, `--dock-capsule-gap` (default `0.5rem`);
- `data-capsule` on the root while the slot is authored.

There is no new prop, emit or exposed member. The README gains the slot's line under Slots and a section, "The capsule". That section covers the motion and reduced motion, and the rule that `.dock-plate` styles both bodies. It notes that the shadow is the root's, and gives the two placements as CSS. It also gives the toolbar rule, and says that a `ScrollProgressRim` on the root traces the pair.

**`GlassDock.vue`.**

- The capsule region (`.dock-persistent.dock-capsule`) and a second plate (`.dock-plate.dock-capsule-plate`) render inside `.dock-controls`.
  - They are one branch of the trailing region's own `v-if`, so a dock without `#capsule` keeps the one anchor it had.
  - The plate is `aria-hidden`. It carries the held register and the grasp carriers, as the dock's plate does.
  - A `#persistent-end`, if also authored, stays on the dock, before the capsule.
- `persistentFace()` and `data-persistent` count the capsule.
- The root takes `data-capsule`. While the toolbar claim holds, it also takes `role="toolbar"` and `aria-orientation`, and the run claims no role. When the claim fails, the root keeps any role the host wrote.
- Escape is bound on the capsule region as on the run. A layer open inside the capsule owns its own Escape.
- The two comments on the retired fission facility now say that it stays absent with no alias, without reading as a bar on this slot.

**`useDockState.ts`.** One condition. While the dock is open or opening, a press on a capsule seat does not set the seat-press flag. The pointer that leaves after it therefore takes the idle window, not the at-once fold that a persistent seat's press arms. Folded, it is a seat's press like any other, and it never opens the dock.

**`useDockRun.ts`.** A `capsuleEl` option.

- The roving set is the run's declared seats, then the capsule's. While the dock is folded the run is inert, so its seats drop out of the set.
- There is one Tab stop for the pair. The arrows, Home and End cross the gap, with no wrap. A capsule seat is never reached for, since it is in no scroll port.
- The toolbar claim needs both containers to hold only declared seats.
- The capsule region gets the key handler and its own mutation observer.

**`dockMorphMeasure.ts`.**

- `capture()` writes `--dock-capsule-px` (K), the region's size on the morph axis.
- `observe()` observes the region.
- `anchorPanes()` copies the region's origin and shift onto the capsule's plate, so the two share one rigid rule and one laid box. It also writes `--dock-capsule-reach` and `--dock-capsule-clip`, which feed the run's clip (right-to-left aware).
- `release()` clears all of these.
- GM-12's reduced-motion fade learns the capsule:
  - `carried()` carries the capsule's plate as a region.
  - `first()` records the dock plate's own box and corners, and whether the capsule's plate was painted and how it looked.
  - On a capsule dock, the fade's old box is the dock plate's and its corner is the root's padding-box corner.
  - The glass copies take no shadow, and the root keeps its cast.
  - A capsule plate hidden before and shown now rises from 0, or from a running copy's strength on a change back.
  - A capsule plate shown before and hidden now leaves a copy that holds the look it showed.

**`styles/capsule.css`** (new, imported after `run.css`). Every selector is keyed on `[data-capsule]`. Each rule on the morph axis has a vertical twin, and the dock plate's scale origin and the run's clip also have right-to-left ones.

- **Private values:**
  - G;
  - K;
  - on (K > 0);
  - neck = clamp(0, T / 0.55, 1);
  - part = clamp(0, 1 − (1 − T) / 0.55, 1);
  - the seam factor, 1 − on × (1 − neck);
  - m = (E·s − K − G·part) / (E − K − G).
- **Layout:**
  - The root's trailing pad is 0.
  - The region has the folded pad at both ends.
  - While the dock is open, the region's leading margin is the pad plus G.
  - A capsule that is the whole folded face lays out as a row, and the leading pad is 0 there.
- **The cast:** open or opening, the root's shadow is the cast alone. Its two inset rim layers would otherwise draw across the gap.
- **The dock's plate:**
  - Open or morphing, it stops (K + G) × on short of the root's end.
  - Its seam corners are the rest corner × seam (counter-scaled by m on the axis), and its seam edge ink is × seam.
  - Mid-morph it scales by m / s about its leading edge, and the pill's leading corners are counter-scaled by m.
  - The cut cap runs in capsule form: the trailing arm × seam, every radius / m.
- **The capsule's plate:**
  - No animation; opacity on; its box is the root's trailing K.
  - Seam corners are rest × seam and trailing corners are rest, with the seam edge ink × seam.
  - It is hidden at folded rest (never its copies). Its seam is held at 1 when it alone is the face.
  - Mid-morph it is carried rigidly, as its region is.
- **The run's clip:** mid-morph, a `clip-path` cuts the run's trailing side at the dock's plate, `--dock-run-inset` inside it. It is lifted under `.is-press-keepalive`.
- **Keyframes:** `gl-dock-capsule-cap-inline-start/-end` and `-block-start/-end`.

**Tests.**

- `GlassDock.capsule.test.ts` (new, 13 tests):
  - unauthored: nothing renders and nothing is stamped; the run is still the toolbar; `#persistent-end` is as it was;
  - authored: the root, region and plate, in order;
  - the pair is one toolbar under the dock's name, horizontal and vertical;
  - an undeclared child claims no role and the host's role stands;
  - `#persistent-end` comes before the capsule;
  - open: one stop, the arrows cross, Home and End, no wrap;
  - folded: the stop is among the capsule's seats;
  - Escape on a capsule seat folds the dock and keeps focus;
  - folded, a press is the seat's;
  - open, a capsule press then a leave takes the idle window;
  - a `#persistent-end` press still folds at once on the leave.

  The file passed 5 runs in a row.
- `g-dock-lattice.test.ts`: the four capsule keyframes join the keyframed-radius list, and `capsule.css` joins `run.css` in the files the gate reads.

**Demo.** `demo/stories/dock/capsule.vue` and `capsule.stage.vue` add the first dock story, "Capsule".

- One live dock, large: five cards, a folded face, and a capsule with the theme switch and a music seat.
- A one-line lede: "Two seats ride in the folded dock and stand off its end while it is open."
- A Placement switch (Centred, Held at the end) and the code.

## Readings

All in `readings/`. Every browser run was headless and under `guarded`; WebKit ran under `--exclusive webkit`. Each run used one browser, a new context per cell, and closed both in `finally`. No server ran.

- **The witness page.** The page (`tools/slim`) is built from each tree's own source into `<tree>/slim-dist` (`tools/build.sh`). Playwright's router serves it (`tools/probe.mjs`).
- **Seats.** The page's dock has six card seats, a folded face, and with `cap=1` the capsule's two seats.
- **"End".** A 400 px row with the dock at its end.
- **Frame rates.** Chromium's headless shell painted at about 120 frames a second here, and WebKit at about 60. A morph is 34 or 35 sampled frames in Chromium and 17 or 18 in WebKit, so each WebKit frame carries about twice the travel.

### Unit suites and types

`vitest run --maxWorkers=2` with the JSON reporter, on both trees (`suites/base.vitest.json`, `suites/build.vitest.json`; the names in `suites/failing.txt`):

| tree | tests | passed | failed | skipped |
| --- | ---: | ---: | ---: | ---: |
| base | 2847 | 2794 | 39 | 14 |
| build | 2860 | 2807 | 39 | 14 |

- **The failures.** The 39 failing tests and the 3 files that fail to load are the same, by name, in both trees. Each reads `docs/` (which the archive leaves out), a built `dist/` or `dist-demo/` (which neither tree has), or the package's own `fourier-math` entry (which resolves to `dist/`).
- **The new tests.** The build's 13 extra tests are the capsule's, and all pass.
- **The earlier lists.** `suites/*.fail.txt` were cut from the reporter's truncated text and are not complete. The JSON lists supersede them.
- **Types.** `vue-tsc --noEmit` (src and demo) exits 0 on both trees. On both, the test project (`tsconfig.test.json`) has the same two errors, the `fourier-math` import. Rerun on the final tree: `suites/build.typecheck.final.txt`.
- **Final tree.** The capsule file and the lattice gate were rerun last: 46 passed and 1 expected fail.

### The dock with no capsule is unchanged

`ident` cell: `r1/chromium-ident.json`, and `r1/webkit.json` under `ident …`.

- **What is compared.** Base and build serve the same page with `cap=0`. Both trees get the same two changes:
  - CSS transitions are made instant, since they run on the engine's clock and no script can hold that;
  - the page's clock is installed at a fixed time and paused.

  Each frame is then one 16 ms step of that clock: the folded rest, 40 frames of an expand and 40 of a fold. Each frame compares the dock's `outerHTML`, 56 computed properties of every element in it, and every element's box.
- **Results:**

  | engine | cells | frames a cell | morphing frames (motion / RM) | distinct frames (motion / RM) | differing |
  | --- | --- | ---: | --- | --- | ---: |
  | Chromium | 390 and 1440, light and dark, motion and RM | 81 | 34 / 0 | 37 / 21 | 0 in every cell |
  | WebKit | the same | 81 | 34 / 0 | 37 / 21 | 0 in every cell |

- **Falsifier** (`r1/ident-falsifier.json`). In the build's served CSS only, the cast rule was unkeyed from `[data-capsule]` so that it reached every dock. The same witness then read 40 differing frames with motion and 49 under RM (Chromium, 1440, light). The CSS was restored before any later reading.
- **Limits.**
  - With transitions instant, a transitioned value is compared at its ends, not mid-transition.
  - The `ident` entries in `r1/chromium.json` and `r1/chromium.log` were read on the page's own running clock, before the witness held it. They are not a reading of the patch.

### The four phases, frame by frame

`phases` cell: `r1/chromium.json` and `r1/webkit.json`. It reads 8 cells per engine (390 and 1440, light and dark, centred and end), each with an expand and a fold. On every painted frame of each morph it reads the boxes of the root, the dock's plate, the capsule's plate, the region and the run, plus the plate corners and the run's clip.

| check, every frame | Chromium | WebKit |
| --- | --- | --- |
| gap against G × part | worst 0.009 px | worst 0.009 px |
| capsule's plate on its region | 0 px | 0 px |
| dock plate's leading edge on the root's | 0 px | 0 px |
| the run's visible end past the dock's plate | never (0 px) | never (0 px) |
| capsule's plate hidden mid-morph | never | never |
| seam corner against its rest corner × neck, expand | 0 px | 0 px |
| seam corner, fold, run that fits (1440 centred) | 0 px | 0 px |
| seam corner, fold, run that overflows (390, and 1440 end) | 12 px; see "What does not hold" | 12 px; the same |

Largest one-frame step as a share of each quantity's travel (all cells):

| quantity | Chromium expand | Chromium fold | WebKit expand | WebKit fold |
| --- | ---: | ---: | ---: | ---: |
| dock plate's size | 0.088 | 0.079 | 0.159 | 0.150 |
| gap | 0.117 | 0.149 | 0.222 | 0.280 |
| capsule's position | 0.084 | 0.075 | 0.141 | 0.154 |
| root's size | 0.084 | 0.082 | 0.154 | 0.154 |
| run's visible end | 0.127 | 0.156 | 0.247 | 0.328 |
| seam corner | 0.153 | 0.753 | 0.280 | 0.758 |

Every share is under a third except one: the seam on the fold of a run that overflows. That is the cut cap's step, below.

**Placement** (`rest` in each cell, both engines, the same numbers):

- **Centred.** The folded dock's centre is on the row's centre (offset 0 px). The capsule travels 104 px at 390 and 180 px at 1440, each way.
- **End.** The folded dock's trailing edge is on the row's end (offset 0 px), and the capsule travels 0 px through both morphs in every cell.

### A press, a hover and the switch

`press` cell, both engines.

- **390, touch** (`collapse="open"`, expand on press, the tracker's case). The dock was open. A tap on the theme switch, then on the song seat:
  - Chromium: 130 and 123 frames; WebKit: 67 and 63.
  - The root and the capsule moved 0 px, with no morph frame and no folded frame.
  - The switch turned dark on (0 to 1).
- **1440, mouse** (expand on hover):
  - The pointer resting on the folded capsule left the dock folded and unmoved for 186 frames in Chromium and 96 in WebKit (about 1.5 s): 11.1.4's rule, with no hover wait from the capsule.
  - Moving to the summary opened it.
  - Open, a press on the theme switch moved nothing and folded nothing (109 and 54 frames).
  - The gap hit-tests as the root (`glass-dock … expanded`). A press there did nothing (111 and 57 frames).
  - The pointer then left: 1.5 s later (186 and 96 frames) the dock was still open and unmoved. It folds on the idle window (6 s), which this cell does not wait for; the unit test reads it.

### Tab, the arrows and Escape

`keys` cell, 1440: `r1/chromium-keys-cap.json` and `r1/webkit-keys-cap.json`, the same in both engines. The first `keys` entries in `r1/chromium.json` and `r1/webkit.json` pressed the arrows with focus on the page, so those entries say nothing; the cell was fixed and rerun.

- **Folded.** One stop in the pair, on the capsule's first seat (`theme`):
  - Tab goes summary, then theme, then out of the dock.
  - Shift+Tab goes back to theme, then the summary.
- **Open.** Enter on the summary opens the dock with focus on the open card (`day`), and the stops are `[day]`:
  - Tab leaves the dock, and Shift+Tab comes back to `day`.
  - Eight ArrowRight presses go place, food, photos, gifts, stay, theme, song, song: the gap is crossed, with no wrap.
  - ArrowLeft goes to theme, Home to day and End to song.
- **Escape** on `song` folds the dock with focus kept on `song`. The stop is then `[song]`: Tab leaves, and Shift+Tab returns to `song`.

### Reduced motion

`rm` cell: 390 and 1440, centred and end, both engines.

- **Expand.**
  - The capsule's plate rises from 0 to 1 over the fade: Chromium 17 frames (about 140 ms at 120 a second), WebKit 9 or 10.
  - The largest one-frame step is 0.07 in Chromium and 0.15 in WebKit.
  - No copy of the capsule's plate is made, since it was not painted before.
  - Copies made: the glass, hold and edge copies of the dock's plate; on the centred dock, region copies of what moved.
- **Fold.**
  - The live capsule plate is hidden in the first frame.
  - Its copy (`region:cap`) fades from 1 to 0 over the same fade: Chromium 16 frames, WebKit 8 or 9.
- **Both.**
  - No copy casts a shadow, and the root keeps its cast on every frame.
  - The capsule's seats stay live and never go below their rest opacity (the switch rests at 0.8, its own style).
  - The capsule region is never inert.

### The cut corner on a fold, with and without a capsule

`cap` cell: `r1/chromium-keys-cap.json` and `r1/webkit-keys-cap.json`. It uses the dock with no capsule, on base and on build.

- **390** (the run overflows). The dock plate's trailing corner is 17.5 px open, with the cut cap running. It is 28 px from the fold's first frame: a step of 10.5 px, the same on base and build, in both engines.
- **1440 with the end row.** Without a capsule the run fits there, so there is no cap and no step.

## What does not hold

1. **The seam steps on the fold of a run that overflows.**
   - **What steps.** Open, the cut cap shows on the seam: 16 px where the rest corner is 28. On the fold's first frame the seam corner steps to 28, then follows 28 × neck down to the square merge. That step is 0.75 of the seam's travel, and the rule is a third.
   - **Where.** At 390 in both placements, and at 1440 on the 400 px end row (the open run overflows there), in both engines.
   - **Cause.** `run.css` takes the cap off a `.collapsed` dock, and a folding dock is `.collapsed` from its first frame. The dock without a capsule steps the same way (the `cap` cell: 17.5 to 28 on base and build alike).
   - **What was tried.** A rule in `capsule.css` kept the capsule's cap keyframes running through the fold (`[data-capsule].collapsed[data-morphing]`). The corner still read 28 from the fold's first frame, with the keyframes applied (`r1/fold-dump.json`, `r1/chromium-fold-cap.json`): on the fold the run's scroll timeline already resolves the trailing arm to the rest corner, so CSS cannot hold the cut. The rule was taken out. The patch and every other reading are without it.
   - **The cure for the next round.** The measure writes the corner the plate shows when the fold starts, and the fold's seam is that corner × neck.
2. **Reduced motion, the end placement: the capsule's area dips.** The capsule does not move there. Over the fade the dock plate's glass copy fades out where it covered the folded capsule, while the capsule's plate fades in over the same area. Composited, the glass in that area is 1 − p(1 − p): about three quarters at mid-fade, back to full at the end. GM-12 holds the dock plate at full strength only where its own old and new boxes overlap. This is derived from the read opacities, not read from pixels.
3. **Reduced motion: the cast changes outline in one frame.** The ruling is one cast, on the root, and none on the copies, so the root's shadow takes its new outline when the dock changes.
4. **Shapes other than the pill.** Mid-morph, the dock plate's leading corners paint the rest corner × m along the axis. Only the pill's are counter-scaled, as the dock without a capsule counter-scales only the pill's (× s). Not read in a browser; the witness page is a pill.
5. **`DockCrossfade` faces** in the run are not under the run's clip. A face that overflows the dock plate mid-morph could show in the gap. Not read.
6. **A capsule first rendered after mount** is measured at the dock's next capture (a morph, or a resize the dock observes). Its own size changes are observed only once the dock re-observes.
7. **Where the capsule's plate sits.** It is inside `.dock-controls`, not a child of the root as the design's risk table put it. It is after the dock's plate in document order. `.dock-controls` has no box of its own, so the plate's containing block is the root's. GM-12's `:scope > .dock-plate` still finds the dock's plate first.

## Not run

- **Vertical and right-to-left docks in a browser.** The rules for both are written; the unit tests read the vertical toolbar's orientation only.
- **The demo story.** It was not built as a site, served or opened in a browser. It type-checks with the rest of `demo/` (`vue-tsc --noEmit`, exit 0).
- **The design's proof items**, not run in a browser:
  - the folded capsule dock beside a `#persistent-end` twin of the same seats, for the same plate paint;
  - the painted boxes at 50, 83 and 133 ms. The per-frame phase readings stand in for these.
- **Pointer cases:**
  - a coarse pointer's 500 ms hold on a capsule seat;
  - a hover at 390;
  - focus on a capsule seat opening a hover dock.
- **The idle fold after a capsule press** (6 s), in a browser. It is in the unit test.
- **A pixel capture of any kind.** Every reading is computed style, boxes, attributes and focus.
- **The consumers.** They were read, not built against the patch. `SITES.md` is a note, not a change to either site.

## Tools

- `tools/tree.sh` makes a tree.
- `tools/build.sh` builds the witness page into a tree.
- `tools/slim/` is the witness page: one dock, with query keys `cap`, `collapse`, `on`, `place`, `orient` and `scheme`.
- `tools/probe.mjs` runs the cells `ident`, `phases`, `press`, `keys`, `rm` and `cap`. Its header says what each reads.
