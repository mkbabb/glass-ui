# atlas's 12-04 relay: what each reading showed (round 1, build)

Model: claude-opus-5-5 (Opus), the build seat of run `atlas-relay-1204`, round 1. Written on 2026-12-04 from 20:38 EST by this Mac's clock; the folder was empty when the round began. Read only on every branch and consumer; nothing committed or staged in the repo.

Inputs read in full: `audit/INBOUND.md`'s last atlas section; sci-report `atlas/docs/tranches/U/design/o45-1201/CHECK-W0-3-chromium.md` (§0, §10 to §13), `W0-REPAIR-2.md` (§4, §6, §10), `census-1204/LEDGER.md` (DR-02, DR-23, DR-60, DR-66), `REGISTER-2026-11-18.md:486-513`, `census-1204/ROUTE.md` §F, `RUNS-A.md`, `RUNS-B.md`, `PLAN-AND-LINES.md` (PL-D11, PL-D15), `VERIFY-COMPLETE.md` A-14, `design/OWNER-1117-GLASS-ROWS.md`, `relays-2026-11-23/SESSIONS.md` (GL-5, GL-9, GL-10, GL-15), `census-1201/SHOTS.md` §24, `design/o45-1201/BUILD-PLAN.md` (the glass rows), `svf-tool-1204/DESIGN-SVF-TOOL.md` §14, `OW-1111-RESULT-2026-11-11.json` (RG-F2), `hotfix-2026-11-30b/REPAIR-2.md` §6; atlas's `PlateDock.vue` and `EntityDetail.vue` on `u/o45-atlas` (`df36993`, the line on production). Glass's `driver/RELEASE-TRAIN.md`, `RELEASE-TRAIN-PLACEMENT.md`, `audit/triage-1119/PLACED.md`, and the LANDING and ROOT files of the sheet-rows, dock-rail, capsule-slot, atlas-minor and slider-press lanes.

## The base

`release/11.2.0` at `b172fbfedf44fcc394e6ac935fb716e2c2da26fb`, read with `git -C ~/Programming/.glass-release-1120 log` at 20:44 (`readings/head.txt`) and unchanged at each later check. From `v11.2.0-rc.3` (`d515ec44b`) to the head are 57 commits: the 11.1.4 merge (`8a6228b55`, with `da59e2d5d` and `c55b2add5`), rc.4's rows, its version commit `0c8e590a6` and its ratchet rebind. `v11.2.0-rc.4` is not tagged: it waits on the slider press row (`slider-press/cure.patch`, `48276b44`, round 3). npm's `next` is 11.2.0-rc.3. One `git fetch` ran in that checkout at 20:44 to read the remote ref; it moved no file and changed no branch. At 21:32, after every reading, the head read `a1f55e7a0`: the slider press row landed (five files, none of G-1's; LANDING.md).

Every tree here is an archive of that commit with `docs/` left out, its own git root, `node_modules` a link to the main checkout's (`LANDING.md`, "Trees").

## G-1: opening a dock moved its persistent seats 4 px

### Cause

`src/components/dock/styles/run.css:177-219` at `b172fbfed`. The run hands its ring reserve back by a negative margin, so its clip reaches `--dock-run-reserve-*` (4 px: the 2 px ring and its 2 px offset, rounded up) past its slot. To keep that clip off a persistent seat, the layers beside a persistent region keep room, but two values of it: the family gap when folded (`.glass-dock:not(.vertical) > .dock-controls > .dock-persistent + .dock-layers`) and the gap plus the reserve when open (the same selector under `:not(.collapsed)`), and the same pair on the trailing side and on the vertical axis. So every dock with a persistent region grows by 4 px as it opens, beside each region. A dock anchored at its end grows toward its start, so its leading persistent seats slide 4 px; atlas's figure docks and story-card dock are anchored at their end with Table and Enlarge leading.

The pair came in with 10.1.5 (`3d811caba`, "the layers keep its room beside the persistent regions"). Atlas met it now because its production line before 18:19 was its own glass line on 10.1.2 (`c51ee18a6`, `u/sp-integ-glass-carousel`), which has no such rule; production 7773f33f is the first atlas deploy on released glass.

### Does a row landing in rc.5 cure it?

No. GM-12 (`dock-rail/rows/GM-12.patch`, `d9774934` as read at 21:03; `c141ea8c` at 20:50) changes `run.css` near the cap and the run (its hunks at 609 to 617) and the dock's fade under reduced motion; it does not touch these rules. The capsule slot (`capsule-slot/rows/M-26.patch`, `6af83e43`) adds `capsule.css` and touches no rule of the room. Read in the browser: `trees/rc5` (the slider press row, MB-08, GM-12, M-5, M-4 and M-11-dialog over the base) opens exactly as the base does (below). M-26 does not apply on the base or over MB-08 and GM-12 (its own lane re-cuts it), so it is read from its source only.

### Cure (`rows/G-1.patch`)

The room beside a persistent region is one length, the larger of the family gap and the reserve, folded and open: four values change to `max(var(--dock-layer-gap, 0.375rem), var(--dock-run-reserve-*))` and the four `:not(.collapsed)` rules go. The run's clip still never reaches a persistent seat (the room is never under the reserve), so the invariant the open rule kept holds, and nothing moves when the dock opens.

- At the house geometry the folded dock is byte-identical in layout: the comfortable gap is 6 px and the compact gap (the cockpit preset atlas's figure docks use) is 4 px, never under the 4 px reserve. The open dock is 4 px narrower beside each region.
- What the open dock gives up: between a persistent seat and the run's clip there is now `gap - reserve` (2 px comfortable, 0 compact) where there was the whole gap, so a seat scrolled partly past the start shows up to that line. At the compact gap the clip lands on the seat's edge, on a whole pixel (the reserve is rounded up), which `run.css`'s reserve comment says cancels exactly in Chromium's hit test; that edge's hit was not read in the browser here.
- A site that sets the gap under 4 px (a `--dock-local-scale` under 1 on the compact rung) now keeps 4 px folded too, so its folded dock grows by the difference; before, its open dock grew instead.
- The leading and trailing edge rule (`max(0, reserve - padding)`, open only) is left: it is 0 wherever the pad is 4 px or more, atlas's pinned pad included.
- The README's sentence on the room now says what the rule does.
- Specificity: the four remaining rules are (0,5,0), equal to the open edge rule above them, and later in the file, so they win beside a region; the empty-summary collapse in `morph.css` is (0,6,0) and still zeroes the margins of a dock whose persistent seats are its folded face.

### Witnesses

**The unit witness** (`tests/components/custom/dock/dock-persistent-room.browser.test.ts`, new, in the house's `*.browser.test.ts` form: bundled Chromium, `run.css`'s source bytes, the gap set to 6, 4 and 3 px with the ring at 4 px): the layers' scroll-axis room is equal folded and open, and equals `max(gap, 4)`, on both sides and both axes.
- On the base (`trees/w1`, the test alone): 6 of 6 fail; open reads `[10, 10]` for a 6 px gap, `[8, 8]` for 4, `[7, 7]` for 3, folded the gap (`readings/g1-witness-base.log`).
- On the cure (`trees/g1`): 6 of 6 pass (`readings/g1-witness-cure.log`).
- The dock unit files that read `run.css` or the regions, on the cure: `g-dock-lattice`, `GlassDock.persistent-face`, `GlassDock.persistent-hover`, `dockMorphMeasure` (97 pass, 1 expected fail), `dock-cap-scroll-timeline-gate`, `GlassDock.run-mark`, `dock-hover-corner`, `GlassDock.run-plain`, `GlassDock.scroll-overflow` (23 pass) (`readings/g1-dock-units*.log`). The tests' type-check has two errors, both in `FourierField.smoke.test.ts` (a built `dist/` import), the same on the base (`readings/g1-tsc-test.log`).

**Atlas's reading on a page of this lane's own** (`tools/app/Page.vue`, `tools/probe.mjs`; built from each tree with the demo's dist config, `tools/build.sh`; served on 127.0.0.1, `tools/run.sh`). The scene is atlas's figure dock as `PlateDock.vue` builds it at `df36993`: an end-anchored horizontal GlassDock with the cockpit preset, `collapse="closed"`, hover open at 120 ms, `run="plain"`, a static plate, the pill shape, Table and Enlarge in `#persistent`, More as the folded face, one tray seat (Download; the story card's case: a tray as wide as More) or two (Download, View data; /bead's case), and atlas's pin of the open inline pad to the folded pad. `house-tray1` is the same dock without the cockpit preset. 1440 x 900, one browser for the run and a context a cell. Three paths from (100, 100), each resting 1.6 s: `pad` rests 2 px past Enlarge, where atlas's census stop on /vft-germination lies (the gap on the face's side); `handle` rests on More; `seat` rests on Enlarge. The reading is the largest inline move of Table and Enlarge over every frame, and the dock's width first and last.

Chromium (148 headless shell, 21:17 to 21:20; `readings/c1.json`, `readings/c1-tables.md`):

| dock | path | base | MB-08 | rc.5 as queued | G-1 | rc.5 with G-1 |
| --- | --- | --- | --- | --- | --- | --- |
| one tray seat | pad | opens at 203 ms; 4 px; 148 to 152 | 4 px; 148 to 152 | 4 px; 148 to 152 | **0 px; 148 to 148** | **0 px; 148 to 148** |
| one tray seat | handle | 4 px; 148 to 152 | 4 px | 4 px | **0 px** | **0 px** |
| two tray seats | pad, handle | 56 px; 148 to 204 | 56 px | 56 px | **52 px; 148 to 200** | **52 px; 148 to 200** |
| house density, one tray seat | pad, handle | 4 px; 148 to 152 | 4 px | 4 px | **0 px; 148** | **0 px; 148** |
| every dock | seat | stays folded; 0 px | stays folded | stays folded | stays folded | stays folded |

Every dock opened at 192 to 217 ms on every tree. The base reproduces atlas's reading: a dock whose tray is as wide as its folded face grows 148 to 152 and its seats slide 4 px (atlas: the story card's dock 100 to 104, /usf and /demand 0 to 4 px); with a second tray seat 56 px (atlas: /bead 52 to 56). With G-1 the first holds its width and its seats, and the second moves by its extra seat alone, 52 px, which is atlas's 10.1.2 line's own reading on /bead.

WebKit reads the same (below, "WebKit").

**The persistent-seat hold atlas asked for is on the base already.** A pointer resting on Enlarge leaves the folded dock folded on every tree, with nothing of atlas's on the page: 11.1.4's hold (`da59e2d5d`, merged into 11.2.0 at `8a6228b55`, after rc.3) keeps a folded dock folded while the pointer rests on a persistent region (its seats, the gaps between them, and the plate out to the dock's edge on their side). It ships in rc.4. Atlas's `holdEnterOnSeat` can go at the repin to rc.4, read on its census. The census stop 2 px past Enlarge lies in the gap on the face's side, so it still opens the dock by design; with G-1 nothing moves when it does.

## G-2: the detented sheet's close left its stub on the foot bar

### Cause

`src/components/sheet/styles.css:758-787` at `b172fbfed`. A bottom sheet with detents takes its size from `--detent-t` and floors at its chrome (`--_sheet-floor`); below the floor the plate slides by `--_sheet-below-floor`, `max(floor, size) - t * 100dvh`. A close tweens `--detent-t` to 0, so the box shrinks to its floor and slides by its own floored size: its top ends at its container's foot. That assumes the foot is the viewport's edge. Atlas's `EntityDetail` seats the sheet's foot at the bar's top (`inset-block-end: var(--dock-bar-reserve)`, 72 px), so the floored stub ends on the bar, on screen, and the unmount cuts it in one frame.

### Does a row landing in rc.5 cure it?

Yes: MB-08 (`sheet-rows/cure.patch`, `5d200f87`). The close no longer tweens the size: the box keeps the size it rests at and slides whole by a transform the compositor runs (`detents/travel.ts`). The travel is read as the leg starts, from the box's inner edge to the viewport edge it leaves by (`travelOf`: `window.innerHeight - top` for a bottom sheet), "the box's own size and any gap a site sets between the box and that edge, so a sheet set in from its edge leaves wholly". The close ends on the frame after the one that shows the box wholly past the edge. G-2 needs no row of its own; its cell is added to MB-08's witnesses (`driver/RELEASE-TRAIN-ATLAS-1204.md`, rc.5).

### Readings

Atlas's sheet as `EntityDetail.vue` builds it: a non-modal Dialog, a bottom SheetContent with detents [0.5, 1] at 0.5, `inset-block-end: 72px` and `max-block-size: calc(100dvh - 72px)`, a fixed 72 px bar painted under it. 390 x 844 with touch, opened by a tap and left 1.4 s, then closed by a tap on its close button, by Escape, or by a mouse drag on its grip (300 px down in 6 steps); every frame filmed for 1.6 s.

Chromium (`readings/c1.json`):

| close | base | G-1 alone | MB-08 | rc.5 as queued | rc.5 with G-1 |
| --- | --- | --- | --- | --- | --- |
| close button | last box top 770.9, 171 px tall: **73 px on screen when removed**, at 413 ms | 73 px | **top 844, 422 tall: 0 px**, removed at 449 ms | 0 px | 0 px |
| Escape | 73 px, at 390 ms | 73 px | **0 px**, at 420 ms | 0 px | 0 px |
| drag | 73 px, at 351 ms | 73 px | **0 px** (the box at its 171 px floor from the drag), at 576 ms | 0 px | 0 px |

On the base the plate's last painted box is its 171 px floor with its top at 771, the bar's top (atlas: [772, 203], its chrome being taller), and the next frame has no plate: a 73 px band of sheet is cut on the bar. With MB-08 the last box stands wholly below the viewport (top 844) for 3 frames before the unmount, which is its "frame after the one that shows it wholly past the edge". This page holds the stub 1 or 2 frames where atlas's page holds it 8; the frames at rest follow the page's load, the cut does not.

WebKit reads the same (below, "WebKit").

## WebKit

Playwright WebKit, the same page, builds, cells and probe, under `guarded --exclusive webkit --timeout 30` (the lock waited from 21:20; the run went 21:27 to 21:30; `readings/w1.json`, `readings/w1-tables.md`).

| cell | base | MB-08 | rc.5 as queued | G-1 | rc.5 with G-1 |
| --- | --- | --- | --- | --- | --- |
| dock, one tray seat, pad and handle | opens at 210 to 214 ms; 4 px; 148 to 152 | 4 px; 148 to 152 | 4 px; 148 to 152 | **0 px; 148 to 148** | **0 px; 148 to 148** |
| dock, two tray seats, pad and handle | 56 px; 148 to 204 | 56 px | 56 px | **52 px; 148 to 200** | **52 px; 148 to 200** |
| dock, house density, pad and handle | 4 px; 148 to 152 | 4 px | 4 px | **0 px; 148** | **0 px; 148** |
| dock, every variant, seat | stays folded | stays folded | stays folded | stays folded | stays folded |
| sheet, close button | last box top 771.0, 171 tall: **73 px on screen when removed**, at 440 ms | **top 844: 0 px**, at 474 ms | 0 px | 73 px | 0 px |
| sheet, Escape | 73 px, at 413 ms | **0 px**, at 444 ms | 0 px | 73 px | 0 px |
| sheet, drag | 73 px, at 307 ms | **0 px**, at 378 ms | 0 px | 77 px | 0 px |

Both engines read alike: G-1 holds the seats and the width wherever the tray is as wide as the folded face and leaves only the extra seats' growth; MB-08 carries the sheet wholly past the screen's edge before it goes. G-1 changes nothing of the sheet, and MB-08 nothing of the dock.

## The rows atlas never sent

Each is booked or closed in `driver/RELEASE-TRAIN-ATLAS-1204.md`, one line each, with its reading. What was read for each:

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

## Atlas's question 7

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

## Not run

- The capsule slot's M-26 in the browser: it does not apply on the base or over MB-08 and GM-12.
- The dwell fold's patch in the browser: its lane is still building (`dock-linger/cure.patch` `e0ab44cc` read at 21:15 for the stack only).
- RG-F2, PagerDots at 320, HandMark's box, the dock's material: read from source and atlas's records only.
- Atlas's own pages and census: atlas runs them on the candidate.
- The vertical dock and the trailing region in the browser: the unit witness covers both by their resolved lengths.
- A persistent seat's last pixel beside a scrolled run at the compact gap (the clip now on its edge), in either engine.

## Deleted

Nothing. The readings were all taken by 21:30, and at 21:32 the one `rm -rf` of this round's trees (`trees/base`, `w1`, `g1`, `mb08`, `rc5`, `rc5g1`, `dist`, and the scratch index `trees/.stack-index`) was refused by the session's permission check. It was not retried in another form. The trees stay, about 190 MB (`base` 29.6 MB, `w1` 28.5, `g1` 28.6, `mb08` 28.7, `rc5` 29.6, `rc5g1` 29.7, `dist` 16.6; `du -sk` at 21:31); each is regenerable by `tools/tree.sh` and `tools/build.sh`. The orchestrator or the owner deletes them and logs each in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No line was written there for this round.
