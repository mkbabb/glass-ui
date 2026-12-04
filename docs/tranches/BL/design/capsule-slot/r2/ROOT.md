# The capsule slot: build, round 2

Build seat, round 2, 2026-12-04 (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). Row M-26. The design is `DESIGN.md` and `mock.html` beside this file, with the orchestrator's calls of 09:07. This round cures the six blocking items of round 1's critique (`critique.md`) and takes its notes. This file covers the build, each reading and what was not run. `LANDING.md` has the patch and what it stacks with; `SITES.md` has the notes for the invitation and the tracker. Round 1's records, patch and tools are in `r1/`, unchanged.

## The base

- `release/11.2.0` at `b172fbfed` (rc.4), read with `git -C ~/Programming/.glass-release-1120` at the start of the round and again at its end (12:01). From round 1's `908a3d985` it changes only `CHANGELOG.md` and `src/styles/tokens/dark-arm.css`; neither is in the patch.
- **GM-12 moved during the round.** At the start, `design/dock-rail/rows/GM-12.patch` was round 11's row, `4fea6c25…` (copied to `readings/GM-12.as-read.patch`). At 10:48 the dock-rail lane replaced it with `5d289cf5…`, the same bytes as its `cure.patch`. That change is in the region loop of the reduced-motion fade only (a region's copy runs the page's running animations and cancels its own CSS animations), with its README sentence and a test.
  - The cures were written over round 11's row (`trees/build`). Their diff was then applied over the new row (`trees/cut12`); it applied with offsets, and the merged `dockMorphMeasure.ts` differs from round 11's build by exactly GM-12's own change (read with `diff`).
  - Every reading below is over `5d289cf5…`, except the smoke run (`readings/r2/smoke.json`), which was over round 11's row.
  - At 12:01 the row was still `5d289cf5…`, the patch still applied on `trees/base12`, and a re-cut from `trees/cut12` was byte-identical to `rows/M-26.patch`.
- **The trees** (`tools/tree.sh`): each a `git archive` of `b172fbfed` with docs/ left out, made its own git root, with node_modules a link to the main checkout's.
  - `trees/base12`: the archive (`6a5f3d1`), then GM-12 `5d289cf5…` (`8a96826`). The dock with no capsule patch.
  - `trees/cut12`: the archive (`959304c`), GM-12 `5d289cf5…` (`7955c40`), the cures' diff (`830e2e1`), then in its working tree a blank line and the new fade test. The build.
  - `trees/r1old`: the archive (`8ec3f0c`), GM-12 `4fea6c25…` (`7ab57a2`), round 1's `M-26.patch` `729f0796…` (`b5d504c`). The falsifier: round 1's patch on the row it was cut over.
  - `trees/base` and `trees/build`: the same over round 11's row (`5e8047f`, `f119804`; `f3960c3`, `4aef2d7` with the cures in the working tree). Used for the smoke run only.
  - `trees/r1`: a make that stopped when round 1's patch did not apply over the new row: the archive (`2db9252`) and GM-12 `5d289cf5…` (`db8ef8e`). Not used.
- `rows/M-26.patch` is `trees/cut12`'s working tree against `7955c40`: src, tests and demo, with the witness page and its build output left out (`tools/cut.sh`, a scratch index, so the tree's own index is not written). It applies on `trees/base12`'s GM-12 commit (`tools/stack.sh`).

## The cures

1. **Under reduced motion the pair's shadow changed in one frame.**
   - **Root.** Round 1 gave the glass copies no shadow beside a capsule and left the root's own shadow on through the fade (its hunks 10 and 11). The root takes its new box in the change's frame, so its cast took the new outline there too. That took away GM-12's hand-off, where the shadow crosses on the copies.
   - **Cure.** GM-12's hand-off stands as GM-12 wrote it: the root's shadow is `none` for the fade, on every dock. Beside a capsule the glass copies still take no shadow, since the pair has one cast. Instead the cast has two copies of its own: `copy("cast", …)`, a copy of the plate with no glass, no edge and no grain that draws the shadow alone. One stands at the root's old box with its old corner and shadow and fades out; one stands at its new box with its corner and shadow now and fades in. Both sit under the glass, on GM-12's clock. On a change back the cast at the root's box plays back to full and the other fades out from where it stands.
   - **Reading.** The cast's strength at the old outline plus at the new is 1 on every frame. Its largest step is 0.13 of the change a frame, in both engines (the fade's own curve over 140 ms). From pixels (a band under the open root), the shadow's largest one-frame change is 0.15 to 0.16 of its travel in light. Round 1's patch, read the same way: the whole change in one frame.
2. **Under reduced motion, held at the end, the capsule's glass thinned at mid-fade.**
   - **Root.** GM-12 holds the glass at full strength only where the plate's own old and new boxes overlap. The capsule's plate was a second layer, fading in over the old body's leaving copy in the same place, and the two composed to 1 − p(1 − p).
   - **Cure.** The fade reads the pair as bodies. Before the change: the dock's plate, and the capsule's plate where it was painted (`pairOf`, read in `first()`). After: the same, as they stand now (`capsuleBodyOf`). Each body leaving is set against each body entering. Where two overlap, one copy holds the glass there at full strength, its ink eased from the old body's to the new one's, and that overlap is cut out of both bodies' fading copies (`clipOut` takes a list). The capsule's plate is carried by its own glass and edge copies for the fade, as the dock's plate is, and the live one stands down until the fade ends. Held at the end, the folded dock covers the capsule's place, so an expand holds the old body against the capsule's plate, and a fold holds the capsule's plate against the folded body.
   - **Reading.** A 6 px band of the capsule's open plate clear of its seats, in Chromium, end placement: the striped page's spread under it stays between 0.75 and 1.15 on every frame of both changes, at 390 and 1440, light and dark (full glass reads about 1, the bare stripes about 22 to 24). Round 1's patch, the same band: 5.6 at mid-fade. The unit test reads the hold copy and the cuts.
3. **The seam stepped on the fold of a run that overflows.**
   - **Root.** Over an overflowing run the cut cap writes the dock plate's corners from the run's scroll (`run.css`), and it is off on a `.collapsed` dock. A folding dock is `.collapsed` from its first frame, so the seam went from the cut corner (16 px) to the rest corner (28) in that frame, then down the neck.
   - **Cure.** `first()` reads the seam's corner the plate shows as the morph arms, across the morph axis, over the seam factor it is drawn at (`seamCornerOf`). On a fold, `anchorPanes()` writes it as `--dock-capsule-corner`, and `capsule.css` draws the seam's corners from it (`--_dock-capsule-corner`, the rest corner when unset), so the fold takes the corner it showed down the neck. `release()` clears it. Read from a frame mid-morph, the corner is divided by the seam factor there, so a reversal continues from the corner on screen.
   - **Not taken.** A cure in `run.css` for every dock. The dock without a capsule must stay as it is, and it still steps at its trailing corner on such a fold (the `cap` cell: 17.5 px to 28 on `base12` and `cut12` alike, in the first frame).
   - **Reading.** On every fold the seam's corner is the shown corner × neck to within 0 px, in both placements, at 390 and 1440, light and dark, both engines. Round 1's patch: 12 px off over 26 frames, a step of 0.43 of the seam's travel.
4. **With no `#collapsed`, the dock's plate never painted under 24 px.**
   - **Root.** `--_dock-capsule-m: max(m, 0.06)` fed the plate's `scale` as well as the corners' divisors.
   - **Cure.** The floor stays in the divisors only. The plate's `scale` reads `--_dock-main-m` unfloored (over `max(--dock-size-scale, 0.06)`, as `run.css` floors that divisor), so the dock's body grows from nothing at the capsule's leading edge.
   - **Reading.** With no `#collapsed`, the two bodies never overlap on any frame of an expand or a fold (0 px), in both placements, at 390 and 1440, light and dark, both engines. Round 1's patch: 24 px over 4 frames on the expand and 23.7 px over 10 on the fold (1440, centred).
5. **LANDING.md understated the patch's state.** It now states the state from this round's readings. `data-capsule` is in the README's capsule section ("While the slot is authored the root carries `data-capsule`…") and in the release-note line, with `#capsule` and `--dock-capsule-gap`.
6. **SITES.md, the invitation's step 2.** The theme turn that moves to the `<nav>` now checks that the click came from the switch (`event.target.closest(".theme-seat")`) before it stops the click, prevents its default or turns the theme. The note says why: without the check it would turn the theme and swallow the press for every card seat.

**The critique's notes.**

- **The demo's end row** is `min(100%, 30rem)`, at least as wide as the open pair (462 px at 1440). Read in its own stage at 1440: the open pair stands in its 480 px row with the run fitting, and the capsule moves 0 px through the idle fold.
- **LANDING.md's hunk table** numbers hunks per file and gives the patch-wide number beside each.
- **Read this round:** the root's inset rims in a capture, a coarse hold on a folded capsule seat, and keyboard focus on a capsule seat opening a hover dock (below).

## The build

`rows/M-26.patch`: 13 files, +1539 −49, 49 hunks. Round 1's `r1/ROOT.md`, "The build", describes the parts this round did not change: the slot and its region and plate in `GlassDock.vue`, the toolbar claim and the roving set in `useDockRun.ts`, the one condition in `useDockState.ts`, the capture of K, the plate's carry and the run's clip in `dockMorphMeasure.ts`, the layout and motion rules in `capsule.css`, the README section, the first unit test and the demo story.

What this round changed, against round 1's patch:

- **`dockMorphMeasure.ts`.**
  - `clipOut` takes a list of overlaps.
  - New: `Body`, `Pair`, `bodyOf`, `capsuleBodyOf`, `pairOf`, `paddingCorner`, `seamCornerOf`, `CAPSULE_CORNER`, and the `firstCorner` state.
  - `carried()` and the region loop are GM-12's own again (round 1 carried the capsule's plate as a region and changed that loop).
  - `first()` records `pair` and `firstCorner`; the `firstPaint` type gains `pair`.
  - `fade()`: the pair's bodies, their overlaps and holds, the capsule's plate copies, the cast copies, and the playback of a cast on a change back. The root's shadow is `none` for the fade on every dock, as GM-12 has it.
  - The fade's end restores the capsule plate's opacity; `release()` clears `--dock-capsule-corner`; `anchorPanes()` writes it on a fold.
- **`capsule.css`.** The seam's corners on the dock's plate read `--_dock-capsule-corner`. The floor of the mid-morph term is in the corners' divisors only; the plate's scale is unfloored.
- **`README.md`.** The reduced-motion sentence says what the fade does now, and a new bullet names `data-capsule`.
- **`capsule.stage.vue`.** The end row is `min(100%, 30rem)`.
- **`dockMorphMeasure.capsule-fade.test.ts`** (new, 4 tests), over a small model of Web Animations as GM-12's own fade test has:
  - the pair's cast crosses between the root's old and new boxes, the two strengths summing to 1 mid-fade, no glass copy casts, and the root's shadow returns at the end;
  - held at the end, an expand holds the capsule plate's place with one copy, clipped to the overlap and never faded, and cuts it out of the leaving body's glass and the capsule's entering glass;
  - a fold holds the folded body's place over the capsule;
  - a dock without the slot makes no cast copy, and its two glass copies carry the old and new shadows, as GM-12 has it.

## Readings

All in `readings/r2/`. Every browser run was headless and under `guarded`; WebKit ran under `--exclusive webkit`. Each run used one browser and a new context per cell, and closed the page, the context and the browser in `finally`. No server ran: Playwright's router serves each tree's witness page from `<tree>/slim-dist`.

- **The witness page** (`tools/slim`) is the critique's superset: the capsule (`cap=1`), a `#persistent-end` twin of its two seats (`pe=1`), `collapse` open, closed or never, `on` hover or press, `place` centred or end (a 400 px row, the dock at its end), no `#collapsed` (`nocol=1`), right to left (`rtl=1`), vertical (`orient=vertical`), and the demo's own capsule stage (`stage=centred|end`), loaded where the tree has it.
- **The probe** (`tools/probe.mjs`) runs every cell named below. Its header says what each reads.
- **Frame rates.** Chromium's headless shell painted at about 120 frames a second here and WebKit at about 60, so a morph is 33 to 39 painted frames in Chromium and 18 to 20 in WebKit, and each WebKit frame carries about twice the travel. The `ident`, `rm` and `postures` cells step Playwright's held clock 16 ms a frame instead.

### Unit suites and types

The whole suite on `trees/base12` and `trees/cut12` (`guarded`, vitest `--maxWorkers=2`; `readings/r2/suites/`):

| tree | files | tests | passed | failed | skipped | the dock's own files |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `base12` | 955 | 2881 | 2828 | 39 | 14 | 45 files, 360 tests, all pass |
| `cut12` | 962 | 2898 | 2845 | 39 | 14 | 47 files, 377 tests, all pass |

- **The failures are the same.** `tools/failing.cjs` compares the two by name: 42 failing entries in both (39 tests and 3 files that fail to load), none only in one (`failing.txt`). They read the built `dist/` and `dist-demo/`, the docs tree the archive leaves out, and the `fourier-math` entry, none of which a tree has.
- **The new tests:** `GlassDock.capsule.test.ts` 13 and `dockMorphMeasure.capsule-fade.test.ts` 4, all passing; GM-12's `dockMorphMeasure.fade.test.ts` (7) and `g-dock-lattice.test.ts` (34) pass beside them.
- **The fade test bites** (`fade-test-falsifiers.txt`; `dockMorphMeasure.ts` copied aside and restored byte-identical after each change). With the pair's cast block off, the cast test and the fold test fail. With the capsule's plate left out of the bodies, the two hold tests fail.
- **Types** (`vue-tsc`, `cut12.typecheck.txt`, `base12.typecheck.txt`): src and demo exit 0 on `cut12`. The tests' project exits 2 on both trees with the same two errors, both in `FourierField.smoke.test.ts`, which imports the built `fourier-math` entry.

### The dock with no capsule is unchanged

`ident` cell, `base12` against `cut12`: `chromium.json` and `webkit-ident.json`.

- **What is compared.** Both trees serve the same page with `cap=0`. Both get the same two changes: CSS transitions made instant (they run on the engine's clock, which no script can hold), and the page's clock installed and paused. Each frame is then one 16 ms step of that clock: the folded rest, 40 frames of an expand and 40 of a fold. Each frame compares the dock's `outerHTML` (inline styles included, so every copy the reduced-motion fade makes and how it is placed and clipped), 56 computed properties of every element in it, and every element's box.
- **Results:**

  | engine | cells | frames a cell | morphing frames (motion / RM) | frames with fade copies (RM) | distinct frames (motion / RM) | differing |
  | --- | --- | ---: | --- | ---: | --- | ---: |
  | Chromium | 390 and 1440, light and dark, motion and RM | 81 | 34 / 0 | 18 | 37 / 21 | 0 in every cell |
  | WebKit | the same | 81 | 34 / 0 | 18 | 37 / 21 | 0 in every cell |

- **Its bite** is round 1's falsifier (`r1/ident-falsifier.json`): the cast rule unkeyed from `[data-capsule]` read 40 differing frames with motion and 49 under reduced motion.

### The four phases, frame by frame

`phases` cell: `chromium-phases.json` and `chromium-nocol.json`, `webkit-phases.json` and `webkit-nocol.json`. 8 cells an engine (390 and 1440, light and dark, centred and end), then the same 8 with no `#collapsed`, each with an expand and a fold on the page's own clock: 33 to 39 painted frames a morph in Chromium, 18 to 20 in WebKit. On every painted frame it reads the boxes of the root, the two plates, the region and the run, the plate corners and the run's clip. (The first runs, `chromium.json` and `webkit-motion.json`, read the same checks at the same values, before the cell learned the run-against-plate figure below.)

| check, every frame | Chromium | WebKit |
| --- | --- | --- |
| gap against G × part | worst 0.01 px | worst 0.009 px |
| seam corner against the shown corner × neck, expand and fold, every cell | 0 px | 0 px |
| the bodies overlap (the dock's plate past the capsule's) | never (0 px) | never (0 px) |
| capsule's plate on its region | 0 px | 0 px |
| dock plate's leading edge on the root's | 0 px | 0 px |
| the run's visible end past the dock's plate | never (0 px) | never (0 px) |
| capsule's plate hidden mid-morph | never | never |

Largest one-frame step as a share of each quantity's travel (all 16 cells an engine):

| quantity | Chromium expand | Chromium fold | WebKit expand | WebKit fold |
| --- | ---: | ---: | ---: | ---: |
| dock plate's size | 0.123 | 0.083 | 0.174 | 0.156 |
| gap | 0.150 | 0.156 | 0.227 | 0.290 |
| capsule's position | 0.124 | 0.083 | 0.158 | 0.150 |
| root's size | 0.124 | 0.086 | 0.170 | 0.160 |
| seam corner | 0.225 | 0.140 | 0.310 | 0.234 |
| dock plate's trailing end | 0.122 | 0.156 | 0.221 | 0.290 |
| the run's visible end, over the plate end's travel | 0.066 | 0.156 | 0.121 | 0.290 |
| the run's visible end, over its own read travel | 0.135 | 0.165 | 0.231 | 0.341 |

- **Every share is under a third but the last figure's WebKit fold** (0.341 at 390, light, centred; 0.30 to 0.32 in seven other WebKit fold cells). That figure is read only while the leaving run still paints: on a WebKit fold it fades out after 7 to 9 of its 18 to 20 frames, so its read travel is that part of the plate end's (38.5 of 96 px in that cell). On every frame of every cell the run's visible end steps as the dock plate's end does on that frame, to 0.01 px (13.12 px both, there), because it is clipped there. Against the plate end's whole travel the step is 0.137 in that cell and at most 0.29 in any. Round 1 read the same figure at 0.328 (`r1/ROOT.md`).

**Placement** (`rest` in each cell): centred, the folded dock's centre is on the row's (0 px) and the capsule travels 104 px at 390 and 180 at 1440 (128 and 204 with no `#collapsed`); held at the end, the folded dock's trailing edge is on the row's end (0 px) and the capsule travels 0 px through both morphs, in every cell.

**Round 1's patch** (`falsifier-r1old.json`, `falsifier-r1old-nocol.json`, Chromium, light): the seam is 12 px off its neck over 26 frames of the fold at 390 (both placements) and at 1440 end, a step of 0.43 of its travel; with no `#collapsed` the bodies overlap by up to 24 px (1440 centred) and 17.4 px (1440 end). The cells bite.

**A fold that reverses an expand** (`reverse` cell, `chromium-phases.json` and `webkit-rest.json`; 390 and 1440, centred and end, folded back at a scalar of 0.3, inside the neck, and 0.7, past it). The fold writes the corner shown at the reversal over the seam factor there (16 px, or 28 at 1440 centred, to a few millionths), and the seam goes on down from the corner on screen with no step: the largest one-frame step is 2.0 to 5.8 px in Chromium and 3.9 to 7.2 px in WebKit, at most 0.26 of the rest corner. The bodies never overlap.

### Reduced motion

`rm` cell: `chromium.json` and `webkit-motion.json`. 390 and 1440, light and dark, end and centred. An expand and a fold, each on the held clock, 16 ms a frame. Every frame reads the root's shadow, each copy's kind, box, strength and shadow, and the plates' strength. Then the two changes again with two captures a frame (Chromium; device scale 1): a 6 px band of the capsule's open plate clear of its seats, and a 5 px band under the open root.

| check | Chromium | WebKit |
| --- | --- | --- |
| frames of fade | 9 | 9 |
| the cast's strength, old outline + new, every frame | 1 | 1 |
| the cast's largest step a frame | 0.13 | 0.13 |
| a frame with the root's own shadow and a cast copy, or with neither | none | none |
| a glass or edge copy with a shadow | none | none |
| the capsule's seats below their rest opacity; the capsule inert | never; never | never; never |
| the capsule plate's band, end placement (spread; glass ≈ 1, stripes ≈ 21–24) | 0.75 to 1.15 on every frame | not read: WebKit's captures paint no blur |
| the capsule plate's band, centred (it rises from the folded page) | 23.8 to 0.9 (dark 21.4 to 1.0), largest step 0.15 of its travel | not read |
| the cast's band under the root (mean luminance), largest step / travel | light 0.15–0.16; dark 0.24–0.31 | not read |

- **The dark cast's share.** In dark the cast's whole travel in that band is 2.2 to 2.4 levels of 255, so its largest step (0.6 to 0.8 levels) is a third of a small travel; the copies' strengths step by 0.13 a frame there as in light.
- **Round 1's patch, the same cell** (`falsifier-r1old.json`): the cast changes outline in one frame (step 1, pixel share 1.0), and held at the end the band's spread rises to 5.6 at mid-fade.
- **Copies made.** Expand and fold, centred: the glass, hold and edge copies of both bodies, the two cast copies, and region copies of what moved; held at the end, no region moves, so there are no region copies.

### A press, a hover and the switch

`press`, `tracker`, `leave`, `pad` and `inflight` cells: `chromium.json` and `webkit-rest.json`.

- **390, touch** (`collapse="open"`, expand on press, light and dark). The dock open, a tap on the theme switch, then on the song seat: the root and the capsule moved 0 px, with no morph frame and no folded frame, and the switch turned the theme (130 and 123 frames in Chromium; 68 and 64, and 67 and 63, in WebKit).
- **1440, mouse** (expand on hover, light and dark):
  - the pointer resting on the folded capsule left the dock folded and unmoved (186 frames in Chromium, 96 and 97 in WebKit, about 1.5 s);
  - moving to the summary opened it;
  - open, a press on the theme switch moved nothing and folded nothing, and turned the theme;
  - the gap hit-tests as the root, and a press there did nothing;
  - the pointer leaving after those presses left the dock open and unmoved 1.5 s later.
- **The tracker's dock** (`collapse="never"`, 390 touch and 1440 mouse, light and dark): split at rest (K 110 px at 390 and 102 at 1440, a gap of 8 px, the capsule's plate shown), the root `role="toolbar"` and the run with no role. A press on the switch moved the root and the capsule's plate 0 px over 150 frames, never folded the dock, and turned the theme.
- **A press, then a leave at once** (a hover dock opened from the summary): open on every read for 1.5 s after the leave.
- **11.1.4's rule, folded:** the pointer on the capsule's block pad or its leading edge never opened the dock in 1.3 s; on the summary's block pad it did.
- **A press on the switch while the expand is in flight:** the dock opened and stayed open, and the theme turned.
- **A coarse hold** (`hold` cell, Chromium only: the touch is sent over CDP, which WebKit has not; `chromium-extra.json`). On a folded press dock at 390, a touch held still 700 ms on the theme switch opened the dock, and the lift turned nothing. A tap on the same seat, folded, turned the theme and left the dock folded. Light and dark.

### Tab, the arrows and Escape

`keys` cell, 1440: `chromium-extra.json` and `webkit-rest.json`, the same in both engines.

- **Folded, a press dock.** One stop in the pair, on the capsule's first seat (`theme`): Tab goes summary, theme, out; Shift+Tab comes back to theme, then the summary.
- **Open.** Enter on the summary opens the dock with focus on the open card (`day`), and the stops are `[day]`. Tab leaves and Shift+Tab returns. Eight ArrowRight presses go place, food, photos, gifts, stay, theme, song, song: the gap is crossed, with no wrap. ArrowLeft goes to theme, Home to day, End to song.
- **Escape** on `song` folds the dock with focus kept on `song`; the stop is then `[song]`.
- **The name.** The root is `role="toolbar"` named "Cards, day and night, and the song", and the run claims no role.
- **Focus opening a hover dock.** Shift+Tab from the page's start lands on the folded pair's stop, the theme switch: the dock opens in that frame, and 900 ms later focus is still on the switch. ArrowLeft from there goes to `stay`, across the gap.

### The rims, the twin and the placements

- **The root's inset rims** (`rims` cell: `chromium-rims.json` and `chromium-phases.json`, `webkit-rims.json`). The open pair at rest, 390 and 1440, light and dark. A capture of the gap, inside the root's box, with the root's shadow as it computes is byte-identical to one with the root's shadow set to `none`: nothing of the root's shadow paints in the gap. Its bite: the shadow the root computes without the capsule's rule (its three inset rims and the cast), set on the same pair, changes the capture in every cell.
  - **The first WebKit read** (`webkit-rest.json`) differed at 390, light and dark. The root's top there is at 763.98 px, so the capture's first row took in a sliver above the root, where the outer cast paints by design. The cell now snaps the capture to device pixels inside the root; read again, every cell in both engines is byte-identical and the bite still differs.
  - The captures are kept: `chromium-open-*.png` and `webkit-open-*.png`, and `chromium-gap-zoom-*.png` and `webkit-gap-zoom-*.png` at 4×.
- **The folded twin** (`twin`, 390 and 1440, light and dark, both engines). `#capsule` against `#persistent-end` with the same two seats: the plate's computed paint (ink, lens, four edge colours, four corners, opacity, clip, scale, animation) is identical and so is the root's shadow; the capsule's plate is hidden; the only difference is the width of the root and of its plate, 150 px against 148.
- **The demo's stage** (`stage`, both engines). Centred, the capsule travels 100 px at 390 and 156 at 1440 through the idle fold; held at the end, 0 px at both. At 1440 the open pair (462 px) stands in its 480 px row and its run fits. The dock is a toolbar named "Cards, day and night, and the music".
- **Right to left and vertical** (`postures`, both engines, held clock, 1440, and right to left at 390). The seam corner on its own side goes from 0 to the rest and back to 0, with no step over a quarter of its travel (0.248 expand, 0.21 fold, at 16 ms a step), the fold writing the shown corner, and the bodies never overlap.

## What a capture shows that the readings do not

- **The gap reads as a notch in one cast.** The design's cast (DESIGN 3.4, and the orchestrator's call on its open question 1) is one shadow, cast by the root around the pair's outline, with the page in the gap left as it is. In a capture the page just above and below the gap is under that cast and the page in the gap is not, so the gap shows as a band a shade lighter than the cast around the pair, the root's box faintly drawn across it (`chromium-gap-zoom-light.png`). That is the ruling as written; a site that wants each body to cast its own shadow puts it on `.dock-plate`.

## What does not hold

Nothing read this round is outside its bound. Carried from round 1, not read:

1. **Shapes other than the pill.** Mid-morph the dock plate's leading corners paint the rest corner × m along the axis; only the pill's are counter-scaled, as the dock without a capsule counter-scales only the pill's.
2. **`DockCrossfade` faces** in the run are not under the run's clip; a face that overflows the dock's plate mid-morph could show in the gap.
3. **A capsule first rendered after mount** is measured at the dock's next capture (a morph, or a resize the dock observes).
4. **The capsule's plate sits inside `.dock-controls`**, after the dock's plate in document order, with the root as its containing block; GM-12's `:scope > .dock-plate` still finds the dock's plate first.

## Not run

- **WebKit's pixel bands under reduced motion.** Playwright WebKit's captures paint no backdrop blur, so the glass and cast bands were read in Chromium only. In WebKit the copies' strengths, boxes and shadows were read frame by frame, as in Chromium.
- **A coarse hold in WebKit.** The hold is sent as a CDP touch, which WebKit has not.
- **A mouse at 390 and a touch at 1440.** The press dock was read with touch at 390, the hover dock with a mouse at 1440.
- **The fold at the end of the idle window after a capsule press.** The browser reads the dock open for 1.5 s after the leave and the unit test for 300 ms; neither waits for the window to close.
- **The demo's story page** (`capsule.vue`) was not served this round. Its stage (`capsule.stage.vue`) was read through the witness page, and both pass `vue-tsc`.
- **The sites.** Neither the invitation nor the tracker was built with the patch; `SITES.md` is the note for each.
- **Safari.** The shipping app was not run (no `safaridriver`, by the brief). Playwright WebKit is the engine build, not the app.
- **Frame cost.** The cells read geometry and paint on each painted frame, not how long a frame takes. Chromium ran its default headless shell, not the GPU lane.
- **The four items under "What does not hold"**: shapes other than the pill, `DockCrossfade` faces in the run, a capsule first rendered after mount, and the plate's place in `.dock-controls`.
- **The trees are not deleted.** This round's `rm` of `trees/r1` was refused by the session's permissions, so the six trees (`base`, `build`, `base12`, `cut12`, `r1old`, `r1`; 28 to 29 MB each, node_modules a link) are kept and logged as not deleted in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `base12`, `cut12` and `r1old` are the ones a critic would read.

## Tools

- `tools/tree.sh` makes a tree; `tools/build.sh` builds the witness page into it.
- `tools/slim/` is the witness page.
- `tools/probe.mjs` runs the cells `ident`, `phases`, `rm`, `press`, `keys`, `tracker`, `leave`, `pad`, `inflight`, `twin`, `stage`, `postures`, `cap`, `hold`, `rims`, `zoom` and `reverse`. `TREE` and `BASE` name the trees it reads; `PHASES_EXTRA=nocol=1` reads the dock with no `#collapsed`.
- `tools/cut.sh` cuts the patch; `tools/stack.sh` reads how it stacks; `tools/shared.py` finds its hunks that meet GM-12's lines; `tools/failing.cjs` compares two suites' failing tests by name.
