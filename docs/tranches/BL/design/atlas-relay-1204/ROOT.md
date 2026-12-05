# atlas's 12-04 relay: what each reading showed

Model: claude-opus-5-5 (Opus), the build seat of run `atlas-relay-1204`. Round 1 was written on 2026-12-04 from 20:38 EST and round 2 from 22:25, by this Mac's clock. Round 2 answers its critic's three blocking items (`critique.md`, "Round 1"); how each was cured is the next section. Round 1's ROOT and LANDING are kept as `readings/r2/ROOT-round1.md` and `readings/r2/LANDING-round1.md`. Every branch and consumer was read only, and nothing was committed or staged in the repo.

## The critic's blocking items, and their cures

1. **G-1 at the cockpit gap.** Round 1's cut moved the run's clip onto a persistent seat's edge, and a scrolled seat then took points inside Enlarge. This round read that again on round 1's cut (below: Chromium and WebKit, the page 0, 0.3 and 0.5 px off, device scales 1 and 2). It also read a second fault in the same cut that the critic did not reach. A fitting run in a host up to 8 px short runs its last seat that far past its slot toward its end. Round 1's trailing room of 4 px let that seat overlap a trailing persistent seat by up to 4 px (`readings/r2/overflow-r1.json`).
   The cure is new (G-1 below). Beside the leading region the room is the larger of the gap and the reserve in both postures, and the gap plus the reserve on an open run that can clip. The trailing region and the vertical dock keep the base's rules. At rest the measure publishes the run's fit before it reads the root, because the room now depends on it. The witness's seam half, at a fractional offset and at device scale 2, is red on round 1's cut and green on the cure, in both engines. Atlas's figure dock was read again: 0 px held on a first open, in both engines.
2. **Row 249 was taken.** The booking's 249 to 253 are now 250 to 254. At 23:30, 250 to 254, M-27, T-51 and F-38 stood nowhere in `RELEASE-TRAIN.md`, `RELEASE-TRAIN-PLACEMENT.md` or `RELEASE-TRAIN-CHECK.md`. `F-38` occurs only inside `LF-38`, row 85's source. The booking file asks the orchestrator to check them again at merge.
3. **The reply's G-2 paragraph.** The unread cause ("The frames at rest follow the page's load") is gone. The paragraph now says what was read. With rc.5 the close ends on the frame after the sheet is wholly off screen, so any held frames are held below it. This round's copy holds the stub 1 or 2 frames on the base (2 after a CDP touch drag, `readings/r2/c2.json`), not atlas's 8 or its 400 to 450 ms. Atlas is asked to film the drag close on rc.5.

The critic's notes are taken too:
- The reply now says that G5, G13 and G16 missed 11.1.2's cut. Atlas's record (`OWNER-1117-GLASS-ROWS.md:210`, `:221`) has glass placing them there, and neither `v11.1.4` nor the head carries them. CommandDialog passes only `modelValue` and `open` (`commandProps`), and `dockMorphMeasure.ts:574` still subscribes to `document.fonts.ready`.
- The reply says what G-1 does to atlas's other docks.
- LANDING's CHANGELOG line names the always-open case.
- The edge rule's residual is named under G-1.
- LANDING names this round's base.

## The base

`release/11.2.0` at `7985347cf7e4c5116e62a9e6245608c1549ab0fc` (21:45:40), read with `git -C ~/Programming/.glass-release-1120 log` at 22:25, the same as `origin/release/11.2.0` there. Over round 1's `b172fbfed` it has the slider press row (`a1f55e7a0`) and its ratchet rebind, and it touches none of G-1's files. `v11.2.0-rc.4` is not tagged.

Every tree this round is an archive of that commit with `docs/` left out, its own git root, and `node_modules` a link to the main checkout's (`tools/r2/tree.sh`).

One read in the release checkout went past the brief's four commands. At 22:56 `git -C ~/Programming/.glass-release-1120 apply --check rows/G-1.patch` checked the CSS-only cut against its work tree. A `--check` writes nothing, and every later check ran in this lane's own base tree (`tools/r2/stack.sh`).

## G-1: opening a dock moved its persistent seats 4 px

### Cause (round 1's reading, unchanged)

The rules are `src/components/dock/styles/run.css:177-219`, the same on `7985347cf`. The run hands its ring reserve back by a negative margin, so its box and clip reach `--dock-run-reserve-*` (4 px) past its slot. The layers beside a persistent region keep the family gap when folded and the gap plus the reserve when open. So every dock with a persistent region grows by the reserve as it opens, beside each region. A dock anchored at its end grows toward its start, so its leading persistent seats slide 4 px. The pair came in with 10.1.5 (`3d811caba`). Atlas met it now because its production line before 18:19 was its own glass on 10.1.2, which has no such rule.

### What the open reserve does, read this round

- **On a run that can clip** (scrolling, or a plain run cut at its end), the open reserve keeps the family gap between a persistent seat and the run's clip. The engines widen a scroller's hit test to about a pixel past its clip, so the gap is what keeps a scrolled seat off a persistent seat's hit. Round 1's cut took the gap to 0 at the cockpit gap, and seat-2 took points inside Enlarge (tables below).
- **On the trailing side of a run that fits**, the open reserve also absorbs the run's end overflow (`tools/r2/overflow.mjs`: a dock from each tree's `run.css` bytes with `data-run-fits` set, held 0 to 10 px short; the 10 px row lies outside the fit). The reserve boxes cannot shrink: the ring reserve is exactly 4 px, twice the 2 px focus ring, and the boxes stop at it. So a run whose seats fit its port, in a host up to twice the reserve short, lays its seats past the slot's end by that much (`overflow-base.json`: 0, 2, 4, 6 and 8 px past at 0 to 8 px short, `fits` true throughout). The base's trailing room of 8 px holds the last seat 8 to 0 px off a trailing persistent seat. Round 1's room of 4 px let it overlap by up to 4 px (`overflow-r1.json`: 4, 2, 0, -2 and -4 px). The cure reads as the base (`overflow-fix.json`: 8, 6, 4, 2 and 0 px).
- **On the leading side of a run that fits**, it does nothing. The run is `overflow: visible`, so nothing clips and nothing scrolls. The first seat starts at the slot's start, because the leading box gives back the leading padding.

### Does a row landing in rc.5 cure it?

No. The queue as it stands touches none of the room's rules: GM-12 (`d9774934`), the capsule slot's M-26 (re-cut at 23:48 as `8247dc97`, over GM-12; it changes neither `run.css` nor `capture`), atlas-minor's rows (`20a8344d`), the dwell fold (`76f9cfa8`) and the touch press (`dock-press-1204/rows/press-1120.patch`, `5d63e5d2`). Read in the browser, `trees/r2-rc5q` (MB-08, GM-12, atlas-minor's rows, the dwell fold and the touch press over the base) opens as the base does: 4 px, 148 to 152 (tables below).

### The cure (`rows/G-1.patch`, round 2)

- **`run.css`, beside the leading region.** The room is `max(gap, reserve)` in both postures. The open rule that adds the reserve now carries `:not([data-run-fits])`: `.glass-dock:not(.vertical):not(.collapsed):not([data-run-fits]) > .dock-controls > .dock-persistent + .dock-layers` keeps `calc(gap + reserve)`.
  - Where the run fits, folded and open are one length, so opening moves no leading persistent seat.
  - Where it can clip, the clip stays the gap off the region, as on the base.
  - The floor at the reserve keeps the run's box off the region at a gap under 4 px. The run is a later sibling and takes hits on its box.
- **`run.css`, the trailing region and the vertical dock.** Unchanged, for the overflow above and because a vertical run is a port in both states. The comment over the rules says why, and the README's sentence names the leading room.
- **`dockMorphMeasure.ts`, `capture`.** It calls `publishYield(root, full)` before it reads the root. `publishYield` changes nothing through a morph, since it holds the reading.
  - A dock that has never opened carries no `data-run-fits`. Its first expand's arm read the root with the wider room, reserved 152 px, and stepped back to 148 when the fit came in mid-morph. That step was read in both engines on the CSS-only cut (below).
  - With the fit published first, the arm reads the box the dock rests in.
  - The flag's docblock now says that the room is part of the port on a dock held at its cap, so across the reserve's width the flag keeps its last reading.
  - The call sits above `const morphing`, because `g-dock-lattice.test.ts:623-625` pins `const morphing` directly before `const rootNow`. A first placement between them broke that test (the suite below), and moving it there changes no behaviour.
- **Specificity.** The new open rule is (0,7,0) and applies only open. `morph.css`'s empty-summary collapse (0,6,0) applies only to `.collapsed` and still zeroes a folded dock's margins. The folded rule (0,5,0) stays after the edge rule (0,5,0) and wins beside a region in both postures where the open rule does not match.
- **At the house geometry.** Every folded dock is unchanged: the gaps, 6 and 4 px, are never under the 4 px reserve. An open dock whose run fits keeps the gap beside its leading region, 4 px less than today. A dock that never folds and whose run fits rests 4 px nearer its leading region. An open dock whose run overflows is unchanged.
- **A site that sets the gap under 4 px.** It now keeps 4 px beside its leading region folded as well, so its folded dock rests up to 4 px wider. Atlas's plates under 40rem set it to 0: 140 to 144 px at rest on this lane's copy.

### Witnesses

**`dock-persistent-room.browser.test.ts`** (round 1's file, rewritten; the house's browser form; `run.css`'s source bytes in Playwright's Chromium):
- *The room*, at gaps of 6, 4 and 3 px with a 4 px ring:
  - the leading room is `max(gap, 4)` folded, folded with the fit held, and open with the fit;
  - an open run that can clip keeps the gap between the leading region and its clip;
  - the trailing region keeps the gap folded and the gap plus 4 open.
- *The seam*: an open dock whose run overflows, at the cockpit gap, with the run at an interior snap rest where seat-2 peeks at the leading clip. It runs at page offsets 0, 0.3 and 0.5 px and device scales 1 and 2. `elementFromPoint` 0.05, 0.25 and 0.5 px inside Enlarge's end, and a real press at 0.5 and 0.25 px inside, must all be Enlarge's.

| tree | Chromium | WebKit (a twin with `webkit`, under `guarded --exclusive webkit`) |
| --- | --- | --- |
| base `7985347cf` | 3 red: the leading open room `[6, 6, 10]`, `[4, 4, 8]`, `[3, 3, 7]` | 3 red, the same |
| round 1's cut (`9ee81f0e`) | 12 red: the clip room 2, 0, 0; the trailing room `[6, 6]`, `[4, 4]`, `[4, 4]`; all six seam cells `seat-2, seat-2, seat-2` | 12 red, the same |
| the cure | 15 of 15 | 15 of 15 |

Logs are `readings/r2/w-{base,r1,fix}-{chromium,webkit}.log`. The base's WebKit log has no closing `exit` line: the first runner stopped under `set -e` after the failing run, and its counts are in the log above that point.

**`dockMorphMeasure.test.ts`**, a new case ("the first expand reads the root with the run's fit"). In its dock model the root's chrome depends on `data-run-fits`, as it now does in the engine. A folded dock that has never opened then expands. On the base it reserves 596 px for a dock that rests at 592 (red). On the cure it reserves 592: 36 of 36 in the file (`unit-measure-{base,fix}.log`, read on `865e30a9`), and it passes again inside the suite on the cure as written.

**The dock's unit suite** (`tests/components/custom/dock`, 36 files):
- base: 324 pass, 1 expected fail, 1 skipped;
- the cure as first placed (`865e30a9`): 1 failed, `g-dock-lattice.test.ts` "the measure reads the posture from the DOM and chrome only at rest", whose pattern no longer matched. That run's log was overwritten by the next one, so its failure is quoted here;
- the cure as written: 36 files, 325 pass (the base's 324 and the new first-expand case), 1 expected fail, 1 skipped (`unit-dock-fix.log`, 23:51).

The cure's source type-check (`vue-tsc --noEmit --project tsconfig.src.json`) is clean (`tsc-src-fix.log`). The tests' type-check has two errors, both in `FourierField.smoke.test.ts` (a built `dist/` import), the same two round 1 read on the base, and none in this patch's files (`tsc-test-fix.log`).

### Atlas's figure dock, on this lane's page

The page is round 1's (`tools/r2/app/Page.vue`, the critic's copy with `s=scroll`), with atlas's plate under 40rem added (`&narrow=1`: the gaps 0, the inline pad 0.25rem, as `ChartFrame.css` sets them). It is built from each tree with the demo's dist config (`tools/r2/build.sh`) and served on 127.0.0.1. The probe is `tools/r2/probe.mjs`: the critic's cells on a fresh page each, so every open is the dock's first.

The trees:
- `fix` is the cure.
- `css` is the cure's `run.css` without the `dockMorphMeasure.ts` change: the cut first built this round, `948ec55e`, read on `fix`'s first build.
- `r1` is round 1's cut.
- `rc5q` is the queue without G-1, and `rc5fix` the queue with it: MB-08, GM-12, atlas-minor's `cure.patch` (M-5, M-4, M-11-dialog), the dwell fold and the touch press, then the cure, which gives tree `833e785f`.

Each cell reads the largest move of Enlarge and Table, the largest one-frame step, and the dock's width first, last and at its widest.

Chromium (`readings/r2/c1.json`, 23:03, for base, r1, css and rc5q; `c3.json`, 23:14, for fix and rc5fix with the measure's call between the pinned pair (`865e30a9`); `c5.json`, 23:49, for fix and rc5fix as written (`33a13d47`), which read the same, cell for cell):

| dock | path | base | rc5q | r1 | css | fix | rc5fix |
| --- | --- | --- | --- | --- | --- | --- | --- |
| one tray seat (cockpit) | pad, handle | 4 px; 148 to 152 | 4 px; 148 to 152 | 0 px; 148 | **4 px mid-open, one 4 px step; 148 to 148 by 152** | **0 px; 148 held; largest step 0** | **0 px; 148; 0** |
| one tray seat, dark | pad | 4 px | 4 px | 0 px | 4 px, step 4, by 152 | **0 px; 0** | **0 px; 0** |
| one tray seat, Reduce Motion | pad | 4 px, one 4 px step | 4 px, one step | 0 px | 0 px | **0 px** | **0 px** |
| two tray seats | pad, handle | 56 px; 148 to 204 | 56 px | 52 px; 148 to 200 | 56 px by 204; 148 to 200 | **52 px; 148 to 200** | **52 px; 148 to 200** |
| house density | pad, handle | 4 px; 148 to 152 | 4 px | 0 px | 4 px, step 4, by 152 | **0 px; 148** | **0 px; 148** |
| atlas's plate under 40rem | pad, handle | 4 px; 140 to 144 | 4 px; 140 to 144 | 0 px; 144 | 0 px; 144 | **0 px; 144 held** | **0 px; 144** |
| every dock | seat | stays folded | stays folded | stays folded | stays folded | stays folded | stays folded |

WebKit, under `guarded --exclusive webkit` (`w1.json`, 23:03, for base and css; `w2.json`, 23:14, for `865e30a9`'s fix and rc5fix and the base again; `w3.json`, 23:58, for fix and rc5fix as written), reads the same:
- base: 4 px, 148 to 152; 56 px with two seats; 140 to 144 under 40rem; one 4 px step under Reduce Motion;
- css: 3.99 px mid-open, its widest 151.99, one 3.99 px step;
- fix and rc5fix: 0 px, 148 held, largest step 0, in light, dark and Reduce Motion; 52 px, 148 to 200, with two seats; 0 px, 144 held, under 40rem.

So on a first open the CSS-only cut grows to 152 and steps back 4 px in one frame. The cure holds the box from the first frame, alone and over the rc.5 queue, in both engines. The narrow plate never stepped: at a gap of 0 both rooms are 4 px.

### The seam, on the real component

The scene is an open GlassDock whose run overflows (`s=scroll`: 12 seats, a 300 px cap), Table and Enlarge in `#persistent`, at the cockpit or house density. The run is scrolled 70 px and left to snap, so seat-2 peeks 22 px (cockpit) or 20 px (house) at the leading clip.

Device scale 1 (`c1.json`, `c3.json`, `w1.json`, `w2.json`; `elementFromPoint` 1.5 to 0.05 px inside Enlarge, and a real pointer on the whole-pixel columns either side of its end):

| tree | room, Enlarge to the clip (cockpit, house) | inside Enlarge, Chromium | inside Enlarge, WebKit |
| --- | --- | --- | --- |
| base | 4, 6 | Enlarge, or the plate past Enlarge's snapped edge at offset 0.3 | Enlarge |
| r1 | 0, 2 | cockpit: seat-2 from 0.5 px in (offset 0), 1 px in (0.3), 0.25 px in (0.5); the pointer at column 198 on seat-2 at offsets 0 and 0.3 | (the critic's round 1 reading: seat-2 0.05 to 0.5 px in) |
| fix, rc5fix | 4, 6 | as the base | Enlarge |

Device scale 2, a real press 0.5, 0.25 and 0.05 px inside Enlarge (`tools/r2/seam.mjs`; `seam-c1.json`, `seam-c3.json`, `seam-w1.json`, `seam-w2.json`):

| tree | Chromium | WebKit |
| --- | --- | --- |
| base | Enlarge, or the plate at offset 0.3 (0.25 and 0.05 px in, past Enlarge's snapped edge) | Enlarge in all 18 |
| r1, cockpit | **seat-2 hovers and takes the click** at offset 0 (3 of 3), 0.3 (3 of 3) and 0.5 (2 of 3) | **seat-2** at 0.3 (2 of 3) and 0.5 (3 of 3) |
| r1, house | as the base | Enlarge |
| fix, rc5fix | as the base | Enlarge in all 18 |

### What the cure does to consumers

Each was read only, from its origin/master. Atlas was read on its production line, `~/Programming/.u-build/o45-atlas` at `c5d566b` (21:44).
- **Atlas's PlateDock** is the one atlas dock with a persistent region (`#persistent`: Table, Enlarge, a lead), horizontal, `collapse="closed"`, anchored at its end by default. At 1440 its seats now hold. On a plate under 40rem (`ChartFrame.css:479-485`, the gaps 0), its folded dock keeps 4 px between Enlarge and More and rests 4 px wider. The reply tells atlas.
- **Atlas's phone bar** (`collapse` false, `--dock-layer-gap: 0`) never folds, and its open room is 4 px with or without the fit, as today.
- **Atlas's rail** is vertical, so its rules are unchanged.
- **Atlas's other docks** (`PlateControls`, `PlateReadingDock`, `StickyScene`) have no persistent region.
- **keyframes' phone TransportDock** (`collapse` false, `#persistent`, house density) rests 4 px nearer its region where its run fits, and is unchanged where it scrolls. Which of the two it is at phone width was not read.
- **daraksha's HeadDock** sets `margin: 0 !important` on the layers.
- **fourier's AnimationControls** has no persistent region.
- **The `dockMorphMeasure.ts` change** alters a result only where the root's size depends on the fit, that is, beside a leading persistent region.

### Residuals of the same root, not changed here

- A dock with a trailing persistent region, or a vertical dock, still grows by the reserve as it opens. An end-anchored horizontal dock with a trailing region, or a bottom-anchored vertical dock with a leading one, still moves those seats 4 px. No consumer read has either.
- The edge rule (`max(0, reserve - padding)`, open only) still grows a dock whose inline pad is under 4 px by the difference when it opens. It is 0 at the house and cockpit geometries and under atlas's pin.
- On a dock held at its cap whose seats come within the reserve's width of fitting, the fit keeps whichever reading it last took (the docblock above). Not read in the browser.

## G-2: the detented sheet's close left its stub on the foot bar

### Cause (round 1's reading)

`src/components/sheet/styles.css:758-787`, the same at `7985347cf`. A bottom sheet with detents takes its size from `--detent-t` and floors at its chrome (`--_sheet-floor`). Below the floor the plate slides by `--_sheet-below-floor`, `max(floor, size) - t * 100dvh`. A close tweens `--detent-t` to 0, so the box shrinks to its floor and slides by its own floored size: its top ends at its container's foot. That assumes the foot is the viewport's edge. Atlas's `EntityDetail` seats the sheet's foot at the bar's top (`inset-block-end: var(--dock-bar-reserve)`, 72 px), so the floored stub ends on the bar, on screen, and the unmount cuts it in one frame.

### Does a row landing in rc.5 cure it?

Yes: MB-08 (`sheet-rows/cure.patch`, `5d200f87`, unchanged since round 1). The close slides the whole box from its rest by a transform. Its travel is read as the leg starts, from the box's inner edge to the viewport edge it leaves by (`detents/travel.ts`, `travelOf`), so a sheet set in from its edge leaves wholly. The close ends on the frame after the one that shows the box wholly past the edge. G-2 needs no row of its own; its cell joins MB-08's witnesses.

### Readings

Atlas's sheet as `EntityDetail.vue` builds it is a non-modal Dialog with a bottom SheetContent: detents [0.5, 1] at 0.5, `inset-block-end: 72px`, and a fixed 72 px bar painted under it. It runs at 390 x 844 with touch, closed by its close button, by Escape, by a mouse drag on its grip, and by a CDP touch drag, with every frame filmed.

Round 1 read it on the base and MB-08 in both engines (`readings/c1.json`, `w1.json`), and its critic read it again. This round read it in Chromium on the base and on rc.5 with the cure (`readings/r2/c2.json`, 23:09; `c4.json`, 23:17):

| close | base | rc.5 with the cure |
| --- | --- | --- |
| close button | last box top 770.95, 171 tall: **73 px on screen when removed**; 2 still frames | top 844: **0 px on screen**; 3 or 4 frames wholly below the screen |
| Escape | 73 px; 2 still frames | 0 px; 3 or 4 frames below |
| mouse drag | 73.2 px; 1 frame | 0 px |
| CDP touch drag | 73.1 px; **2 still frames, 8.8 ms** | 0 px; 2 or 3 frames below |
| close button, drag, Reduce Motion | fades in place, opacity 0 when removed | the same |

Atlas reads 8 still frames on the close button and Escape, and 399 to 425 ms after a drag. No seat has reproduced either: this copy holds the stub 1 or 2 frames, and 2 after a touch drag. What was read is that with MB-08 the close ends on the frame after the sheet is wholly off screen, so whatever holds the last frames holds them below the screen. The reply says that and asks atlas to film the drag close on rc.5.

## The rows atlas never sent (round 1, held by its critic; renumbered in round 2)

Each is booked or closed in `driver/RELEASE-TRAIN-ATLAS-1204.md`, one line each, with its reading. Round 2 changed only the numbers: the 11.2.1 rows are 250 to 254 (round 1's 249 to 253; section 8 of `RELEASE-TRAIN-PLACEMENT.md` took 249 at 20:45). What was read for each:

- **G-R2-PRINT-1.** `src/styles/print.css` on the base: `transition: none !important` on every element under print, from 11.1.2's `9cbb5a314`. Closed as met.
- **PagerDots G-6.** `PagerDots.vue` on the base: `.goo-dot` and `.pager-dot` take `flex: 0 1 var(--pager-hit-cell)` with no minimum, "shrinking alike when the rail's parent gives it less room than its cells" (`3b342164e`, after rc.3, in rc.4). Not read at 320 here.
- **The sheet's exit under reduced motion; ExpandableContainer under reduced motion.** atlas's CHECK-W0-1 owed rows 3 and 9 read both "on both builds". Glass's detented sheet fades in place under reduced motion (`detents/use.ts`, the close; MB-08 keeps it); the drawer atlas measured is its own until its W1-L4. ExpandableContainer's one-frame size change is glass's: 11.2.1's reduced lane.
- **HandMark past its box; G-5 (3B-10).** CHECK-W0-3 §5 reads the marks "on both builds", so not a production regression: 11.2.1.
- **The dock's material in light.** CHECK-W0-2 §10.1: the dock's ground L 0.99 to 0.90 at 390 light, every page ground equal. atlas's 10.1.2 line carried its own glass branch's near-opaque paper (OWNER-1117 G10's status); 11.x's is the released material. Booked with D3's recut and the owner's paper question, not rc.5.
- **The phone Select's sheet naming its field.** Row 108 (O-399), booked for 11.2.1's menus lane.
- **The dock-measure ResizeObserver loop in WebKit.** Row 89 (no ResizeObserver callback reads layout in its delivery), 11.2.1's dock lane; /svf's cell joins it.
- **RG-F2.** A start-anchored vertical dock holding its crest end through the morph. Not read in the browser here; 11.2.1's dock lane reads it first on rc.4 (dock-frames' `0f76cef5b` may meet it).
- **`morph.css`'s `:empty` rules.** On the base no `:has(.dock-layer--summary:empty)` is left (`0f76cef5b`, 11.1.2, moved them to `data-summary`); closed.
- **G-SVF-1, G-SVF-2.** DataTable's sticky head and first column shipped in rc.1 (`27a8330cf`); the year scrubber (a two-thumb range with per-mark styles) is new API, 11.4.0.
- **G-D1, G-D2, G-F2, G-D4.** From SHOTS §24 and atlas's BUILD-PLAN glass rows. G-D1 joins BM-6's openings (11.4.0); G-D2's anchor half shipped in rc.4 (`64ba4a8df`, the list holds still under a press) and its face, with G-F2's well, is a new row for the dock redesign (11.3.0); G-D4 is conditional on a sideways scroll that `fit` (rc.1) replaces.
- **R-313 to R-340 less R-317.** Each placed by what it asks: process rows closed with their reason or joined to BL's close (Z-28), the rest joined to the rows that already hold them, two new 11.2.1 reads (R-336, R-337). R-340 names a 2026-11-12 study of 12 precepts and a 30-check rubric that no BL or BM record holds; atlas is asked for its file.
- **The caption size (3B-09).** Atlas's.

## Atlas's question 7 (round 1's table, held by its critic, with round 2's three changes)

Atlas's G1 to G16 are its OWNER-1117 rows, with G16 the GlassDock setup-time read (O-418), as its census reads them (`census-1204/VERIFY-COMPLETE.md` A-14). rc.4 is `v11.2.0-rc.3..b172fbfed` plus the slider press row; rc.5 is MB-08, GM-12, M-26, atlas-minor's M-5, M-4 and M-11-dialog, the dwell fold, and G-1.

| id | what | release | carried by |
| --- | --- | --- | --- |
| G1 | the card and rounded shapes' two radii through the morph; a folded card or rounded dock a 16 px-cornered square | 11.3.0 | the dock redesign (B19); RULINGS-8: a folded card or rounded dock is a disc |
| G2 | the phone filter sheet's 203 px stub on every close | 11.1.1 (cured as built); the whole-box slide in rc.5 | 11.1.1; MB-08 |
| G3 | the accent rim's weight | 11.4.0, held for the owner's look | F-15 |
| G4 | SegmentedTabs labels overlapping | atlas's own stylesheet | none |
| G5 | CommandDialog passing its attributes to Command | 11.2.1 (not in rc.4; `CommandDialog.vue` binds only `modelValue` and `open` on the base) | row 119, menus (B6) |
| G6 | a chosen check on Command rows under `multiple` | 11.4.0 | F-15 |
| G7 | the 14 px Command field on a phone | atlas's own critical CSS | none |
| G8 | CommandDialog's height changing in one frame | in part in rc.3 (`fbb8282c8`: the palette hangs from 18% so its field stays put); the height's tween or hold 11.3.0 | T-17 |
| G9 | the dock search re-ranking a source's rows | 11.3.0, an owner question | T-17 |
| G10 | opaque paper with no blur | the legibility floor in 11.1.2 (`952126cf2`); the paper and blur 11.4.0, an owner question | F-15, Q-21 |
| G11 | a hover surface anchored to a point of data | available now (`PopoverContent :reference`); the glide 11.4.0 | F-15 |
| G12 | an in-flow collapsible dock changing its box | 11.3.0; the open room's part in rc.5 | T-17; G-1 |
| G13 | a tooltip opening on a scripted focus | 11.2.1 (not in rc.4) | row 118, menus (B6) |
| G14 | a leading mark in menu and select rows | 11.4.0 (Select's leading slot may come in 11.3.0 with T-43) | F-15 |
| G15 | a drawn-icon component | 11.4.0 | F-15 |
| G16 | GlassDock's setup-time layout (`document.fonts.ready`) | 11.2.1 (still subscribed on rc.4's head, `dockMorphMeasure.ts:574`) | row 87, the dock lane (B5) |
| GL-5 (a) | DataTable's sticky head and first column | rc.1 | `27a8330cf` |
| GL-5 (b) | `fit` and `@fold` | rc.1 | `101d6f95a` |
| GL-5 (d) | the caption slot, a row header, a column width | rc.1 | `9f7fdfdaa` |
| GL-9 | a dock whose seats outrun its width | 11.3.0 (question 27, default no menu) | T-12 |
| GL-10 | the Dialog entering from its opener | rc.5 | atlas-minor's M-4 (`5-M-4.patch`, `d19c1a2f`, in review) and M-11-dialog (`cf6dbb29`) |
| GL-15 | a range Slider's finger target | rc.4 (`237e9fa69`, the 44 px target inside the slider's box; `48226de2a`, a touch waits for its direction); the thumbless default 11.4.0 | F-3 (BM-5) |

Also in rc.4, of atlas's relay rows: G-3 (`--control-text-sm` at 14 px under a coarse pointer, `11c92fbc3`), the persistent-seat hold (`da59e2d5d`), the pager's shrink (`3b342164e`). In rc.5: G-1 and G-2 as above, and the dwell fold (atlas's CHECK-W0-1 owed 19, the figure dock folding 6 s after the pointer leaves).

Round 2's changes to this section:
- rc.5's queue now also holds the touch press (`dock-press-1204`, `press-1120.patch`, a press kept alive through a fold), queued at 21:39. It touches none of the ids above.
- atlas-minor's critic held M-4 and M-11-dialog at its round 9 round 2 ("holds, nothing blocking"), so GL-10's row in the reply drops "in review".
- G5, G13 and G16 were placed in 11.1.2 in glass's answers to atlas (`OWNER-1117-GLASS-ROWS.md:210`, `:221`) and missed that cut. None is on `v11.1.4` or `7985347cf`, and the reply says so.

## Not run

- The capsule slot's M-26 in the browser. Its re-cut (`8247dc97`, 23:48) stacks with G-1 in both orders (`readings/r2/stack.txt`, 00:00), but no tree here was cut with it.
- keyframes' TransportDock at phone width: whether its run fits.
- The bistable band of a capped dock, the trailing region and the vertical dock in the browser: the unit witness covers their lengths.
- RG-F2, PagerDots at 320, HandMark's box, the dock's material: read from source and atlas's records only, as in round 1.
- Atlas's own pages and census: atlas runs them on the candidate.

## Deleted

Nothing could be deleted this round. At 22:35 the removal of round 1's trees was refused by the session's safety check, both as a loop and as one command with literal absolute paths. The trees are `trees/base`, `w1`, `g1`, `mb08`, `rc5`, `rc5g1` and `dist`, plus `trees/.stack-index` and `.stack-err`, about 190 MB on round 1's base `b172fbfed`. The removal was not tried in another form. This round's trees join them: `trees/r2-base`, `r2-r1`, `r2-fix`, `r2-rc5q`, `r2-rc5fix` and `r2-dist`, sized in LANDING. Each is regenerable by `tools/r2/tree.sh` and `build.sh`, and every reading from them is taken. The orchestrator or the owner deletes them and logs each line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No line was written there this round.
