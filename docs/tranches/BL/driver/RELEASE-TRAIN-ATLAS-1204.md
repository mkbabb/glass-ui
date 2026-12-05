# Release train: atlas's 12-04 relay, booked

Build seat of run `atlas-relay-1204` (launched 19:37 on 2026-12-04), `claude-opus-5-5`: round 1 written from 20:38 EST by this Mac's clock, round 2 from 22:25 on its critic's three blocking items (`design/atlas-relay-1204/critique.md`). The orchestrator merges this file into `RELEASE-TRAIN.md`; nothing here edits that file or `RELEASE-TRAIN-PLACEMENT.md`. The relay is `audit/INBOUND.md`'s last atlas section ("atlas's O45-W0 owed rows and its never-sent rows", 2026-12-04 19:36). Round 1 read every row against `release/11.2.0` at `b172fbfed` (rc.4's version commit and its ratchet rebind); round 2 read G-1 and the stack against `7985347cf` (the slider press row `a1f55e7a0` and its ratchet rebind, rc.4 still untagged), which touches none of G-1's files. The readings, the patch's cause and its witnesses are in `design/atlas-relay-1204/ROOT.md`; the patch hash, base and stack in its `LANDING.md`.

**Row numbers.** Round 1 booked 249 to 253, and `RELEASE-TRAIN-PLACEMENT.md` section 8 booked 249 at 20:45 (`cc624ca2a`, the Blob's breath). This file's rows are now 250 to 254. At 23:30 no row 250 to 254, M-27, T-51 or F-38 stood in `RELEASE-TRAIN.md`, `RELEASE-TRAIN-PLACEMENT.md` or `RELEASE-TRAIN-CHECK.md` (`F-38` occurs only inside `LF-38`, row 85's source). The orchestrator checks the six again when it merges.

What it does to the train:

| release | rows added | rows changed | rows closed or joined | lane |
| --- | --- | --- | --- | --- |
| 11.2.0-rc.5 | M-27 (G-1) | MB-08 gains G-2's cell | none | atlas-relay-1204, then the release seat |
| 11.2.1 | 250 to 254 | 89 (the /svf cell) | 108 (the phone Select's name, a duplicate), 243 (R-325) | B5, B6, B11, B12, surfaces-1121 |
| 11.3.0 | T-51 | none | rows joining O-401's, T-12's, T-17's, T-20's, T-21's, O-409's, O-370's and M-19's bookings | B16, B19, T-17's lane |
| 11.4.0 | F-38 | F-3, F-4, F-19 | F-31 (R-331), F-35 (R-313's haptics) | bm5-slider, bm6-presentations, B22, B23, B29 |
| 12.0.0 | none | Z-11, Z-15, Z-17, Z-20, Z-21, Z-27, Z-28 | none | B24, B34, B35, v1200-lanes |
| closed | | | G-R2-PRINT-1, PagerDots G-6 (in rc.4), the sheet's reduced exit (glass's half), morph.css's `:empty` rules, G-SVF-1, G-D4, the caption size (3B-09), R-313's notes half, R-315, R-319's notes half, R-320, R-321, R-324, R-328, R-340 | |

Rules applied: `RELEASE-TRAIN-PLACEMENT.md`'s ("Rules the rows follow") and the patch rule (`RELEASE-TRAIN.md`, "Numbers"). rc.5 takes only a regression on atlas's production: a box or a frame that atlas's line before 18:19 held and 7773f33f (glass 11.2.0-rc.3) does not. A row a later release already met is closed with the commit that met it.

---

## 1. 11.2.0-rc.5

| # | row | source | state |
| --- | --- | --- | --- |
| M-27 | G-1: opening a dock whose seats fit moves no leading persistent seat. The layers beside a persistent region kept the family gap folded and the gap plus the ring reserve open (`run.css:177-219` at `7985347cf`, from 10.1.5's `3d811caba`), so every dock that opened grew by the reserve (4 px) and an end-anchored dock slid its leading seats by it from under a resting pointer: atlas's census stop on /vft-germination's story card, its figure docks opened by pad or More (4 px over its 10.1.2 line; /bead 52 to 56). The reserve's room is for the run's clip, and a horizontal run whose seats all fit (`data-run-fits`) clips nothing (it is `overflow: visible`). Beside the leading region the room is now the larger of the gap and the reserve, folded and open, and the gap plus the reserve only on an open run that can clip, so a scrolled seat stays the gap off a persistent seat (4 px at the cockpit gap, 6 at the house's). At rest the measure publishes the run's fit before it reads the root (`dockMorphMeasure.ts`), so a dock's first open reserves the box it rests in. The trailing region and the vertical dock keep their open reserve: a fitting run's seats can run past its slot toward its end by up to twice the reserve, and a vertical run is a port in both states. Witnesses: `dock-persistent-room.browser.test.ts` (the room and the seam hit at page offsets 0, 0.3 and 0.5 px and device scales 1 and 2), red on the base (3) and on round 1's cut (12, seat-2 inside Enlarge), green on the cure (15 of 15), in Chromium and Playwright WebKit; `dockMorphMeasure.test.ts`'s first-expand case, red on the base (596 px reserved for 592), green on the cure; atlas's figure dock on a page of this lane's own, 0 px and 148 px held on a first open in both engines, alone and over the rc.5 queue (ROOT.md). Not met by GM-12, the capsule slot, the dwell fold or the touch press: none touches these rules. | INBOUND 12-04 (G-1); sci-report `CHECK-W0-3-chromium.md` §11.1, `W0-REPAIR-2.md` §4, §10 | patch written (`design/atlas-relay-1204/rows/G-1.patch`, `33a13d47`, round 2); its critic owed |
| MB-08, changed | G-2 is MB-08's: the detented sheet's close slides the whole box from its rest to the viewport's edge, its travel read as the leg starts (`detents/travel.ts`, `travelOf`: `innerHeight - top`), so a sheet a host seats above its foot bar (atlas's `EntityDetail`, `inset-block-end: var(--dock-bar-reserve)`) leaves wholly. On the base the close shrinks the box to its floor (203 px on atlas's sheet, 171 on this lane's copy) and slides it by `--_sheet-below-floor`, which stops at the container's foot, so the stub is on the bar, 73 px of it on screen in this lane's copy, when the unmount cuts it. With MB-08 the last frames show the box wholly below the viewport, in Chromium and Playwright WebKit. MB-08 gains this cell as a witness. No patch of its own. | INBOUND 12-04 (G-2); `CHECK-W0-3-chromium.md` §11.2, `W0-REPAIR-2.md` §6 | carried by MB-08 (`sheet-rows/cure.patch`, `5d200f87`) |

## 2. 11.2.1

| # | row | source | state |
| --- | --- | --- | --- |
| 250 | ExpandableContainer under Reduce Motion changes its size in one frame (atlas, both builds). Under reduced motion the size change crossfades or passes through its frames on the instant clock; no frame cuts. Read on rc.3's container (`0b0db9b70`: `origin`, `@settle`, `data-phase`) first. | atlas CHECK-W0-1-chromium owed 3 (census PL-D11) | specified, no lane (B11) |
| 251 | HandMark's ink runs past its box: on screen at 390 (/sci's cover unit clipped while it reveals, a title term +6 px, /bead +5, /speedtest +11; atlas reads it on both builds, so not a production regression) and on paper (Figure 3's mark 30 px past the 710 px print column, atlas 3B-10). The mark stays inside its box on screen and in print. HandMark leaves in 12.0.0 (Z-11). | atlas CHECK-W0-1-chromium owed 12, CHECK-W0-3 §5; legis 3B-10 | specified, no lane (surfaces-1121) |
| 252 | RG-F2: a start-anchored vertical dock holds its crest end through the morph (the top edge stays, the bottom travels, the disc is the last frame; on open the crest holds from frame 0 and no control draws outside the plate). Read on rc.4 first: dock-frames' `0f76cef5b` and 10.1.3's per-child origin may meet it; closed with that commit if they do. | atlas OW-1111 fin.open RG-F2 (census RA-D3) | specified, no lane (B5, read first) |
| 253 | A DropdownMenu stays inside the viewport and leaves the page's scroll usable, read at 390 and 1440 beside row 109's long Select. Cure where it does not. | atlas R-336 | specified, no lane (B6, read first) |
| 254 | The boot-graph test builds the demo dist it reads, or names the command in its failure message. | atlas R-337 | specified, no lane (B12) |
| 89, changed | Gains atlas's /svf cell: the dock's measure loops inside its own ResizeObserver delivery in WebKit on /svf's reading page at 390. | atlas census RB-D13 | specified, no lane (B5) |
| 108, joined | The phone Select's sheet not naming its field is row 108 (O-399), already booked. | atlas CHECK-W0-1-chromium owed 5 (census PL-D15) | as row 108 (B6) |
| 243, joined | R-325 (the demo's playground subsumes the dock stories, the token-colour story leaves the vertical dock, the curve gallery matches keyframes.js's easings) is row 243's. | atlas R-325 | as row 243 (B12) |

## 3. 11.3.0

| # | row | source | state |
| --- | --- | --- | --- |
| T-51 | DockTrigger's face, from atlas's dials: a resting well (a fill that deepens on hover), the value start-aligned with no held width, the trigger's edge in `--glass-accent`, its face on the cells' inset at every pointer. A press that darkens without the squish is put against the house's ruled press (`--scale-press-dock`, which atlas sets to 1 on its dials today). The list that holds still under a press shipped in rc.4 (`64ba4a8df`); rc.1's width tween is in. | atlas G-D2, G-F2 (census-1201 SHOTS §24; DESIGN-FILTERS F-7, DESIGN-DOCKS D-3) | specified, no lane (B19, with T-5's seat values) |
| O-401, joined | R-316 (small docks keep round ends; a collapsed dock's width equals its height on every frame of the collapse) joins O-401's booking (the card and rounded shapes; a folded card or rounded dock is a disc, RULINGS-8). | atlas R-316 | as O-401 (B19) |
| T-12, T-20, T-21, joined | R-323 (rail items overflow without growing the dock; a scroll-compact state; menus and sliders fold with the dock) is GL-9's menu (T-12, question 27), the scroll-compact state (T-20) and the run's glide (T-21). | atlas R-323 | as those rows (B19) |
| T-17, joined | R-322's first half (TextMark ships) and R-335 (W-B.19's six questions ruled, its WebKit gate passing) are T-17's. | atlas R-322, R-335 | as T-17 (T-17's lane) |
| O-409, O-370, M-19, joined | R-313's dock items: the controls preset (O-409) and the dock's opacity (O-370) ride the redesign (B19); the top-left close chip is M-19's Close redesign (B16). | atlas R-313 | as those rows |

## 4. 11.4.0

| # | row | source | state |
| --- | --- | --- | --- |
| F-38 | A two-thumb range Slider whose marks take per-mark styles (hollow, dashed), for /svf's year scrubber. New API. sci uses two Selects until it ships. | atlas G-SVF-2 (`svf-tool-1204/DESIGN-SVF-TOOL.md:1170`) | specified, no lane (bm5-slider) |
| F-3, changed | Gains R-318: the expanded view the owner kept (O-426, 2026-11-23) is on by default and grows and shrinks by tween, held by a visual spec. The `loupe` prop's removal stays Z-2's. | atlas R-318 | specified, no lane |
| F-4, changed | Gains G-D1: a list's rows hold their places as it opens and closes (no slide, no scale), by BM-6's clip from the trigger or the menu register's slide 0 and scale 1. | atlas G-D1 (SHOTS §24; DESIGN-DOCKS 4) | specified, no lane (bm6-presentations) |
| F-19, changed | Gains atlas's reading of the dock's material on 11.x: its own ground L 0.99 to 0.90 at 390 light (0.94-0.97 to 0.91-0.92 at 1440) against atlas's 10.1.2 line, every page ground equal; and R-326 (no surface reads grey, a tint test with no veil). Not rc.5: the 10.1.2 line's near-opaque dock came from atlas's own glass branch's paper (G10's status), and the material on 11.x is the released one; a change waits on D3's recut and the owner's paper question (Q-21). | atlas CHECK-W0-2-chromium owed 3; R-326 | specified, no lane (B29) |
| F-31, joined | R-331 (multi-phase animations on keyframes.js's one clock, no hand-rolled frame loop) is F-31's. | atlas R-331 | as F-31 (B23) |
| F-35, joined | R-313's haptics are F-35's (design first, B22). | atlas R-313 | as F-35 |

## 5. 12.0.0

| # | row | source | state |
| --- | --- | --- | --- |
| Z-11, changed | Gains R-322's second half: atlas's EChartOrnament moves to TextMark, so no HandMark import is left at its newest ref when Z-11 removes it. | atlas R-322 | specified, no lane |
| Z-15, changed | Gains R-339: the greenfield GlassDock API (fourteen props to eight) lands with the dock release's deletions, or B24 strikes it with its reason. | atlas R-339 | specified, no lane |
| Z-17, changed | Gains R-334: the engagement rim lands with the engagement register, or is struck; every interactive element shows an engaged state. | atlas R-334 | specified, no lane |
| Z-20, changed | Gains R-327 (a lint over src for dead CSS knobs, undefined tokens and unmatched `@container` rules, with W-C.4), R-329 (DESIGN.md and the precepts define each term in use and drop the retired ones, with W-C.3), R-330 (no Chrome-only branch in a component, with W-C.5's browser targets; an `@supports` enhancement over a cross-engine base stays) and R-333 (the B9 flatten and its directory-bound test, with W-D.1). | atlas R-327, R-329, R-330, R-333 | specified, no lane (B34) |
| Z-21, changed | Gains R-332: glass components set type on the glass scale, with no `text-xs` or `text-sm` class outside comments, read with W-E.7's coarse type model. | atlas R-332 | specified, no lane (B35) |
| Z-27, changed | Gains R-314 (a MIGRATION row for each export removed in an earlier major with none: critical-partition, useBloomUp, useDockFission, useDockContextSilhouette, useLiquidSpine, docs/canon/primitives.json) and R-338 (MetricStack and the metric-cell files move to speedtest, per the 2026-06-07 ruling; a removal, read at B24's census with T-41, speedtest's own MetricStack ask). | atlas R-314, R-338 | specified, no lane (B24) |
| Z-28, changed | Gains R-319's register half: at BL's close every INBOUND row is cited by the commit that landed it or closed with its reason. | atlas R-319 | specified, no lane |

## 6. Closed, with the reason

| row | reason |
| --- | --- |
| G-R2-PRINT-1 (an overlay printed at (0, 6)) | Met in 11.1.2: the print layer sets `transition: none !important` on every element under print (`src/styles/print.css`, `9cbb5a314`), so no plate's discrete `display` transition holds it on paper. On rc.3. Atlas's `transition: none` on `[data-plate-layer]` can go. |
| PagerDots G-6 (308 px at 320) | In rc.4: the pager's cells shrink alike inside the box the rail is given (`3b342164e`, PagerDots.vue `.goo-dot` and `.pager-dot`, `flex: 0 1`). Atlas reads it at 320 on rc.4; a rail that still runs past its column comes back as an 11.2.1 cure. |
| The sheet's exit under reduced motion (glass's half) | Glass's detented SheetContent fades in place under Reduce Motion (11.1.1; `detents/use.ts`, the close), and MB-08 keeps that fade. The Filters drawer atlas measured is atlas's own until its W1-L4 moves it onto SheetContent; its off-screen mount and the press lost in the rise are then MB-08's (the close ends on the frame after the box is wholly past the edge; a press holds the slide). |
| `dock/styles/morph.css`'s `:empty` rules | Met in 11.1.2 (`0f76cef5b`): the collapsed `:has(.dock-layer--summary:empty)` rules became `data-summary` attributes; rc.3 carries none. The flat `.dock-layer--summary:empty` rules left restyle nothing on an insertion elsewhere. |
| G-SVF-1 (DataTable's sticky header and first column) | Met in rc.1 (`27a8330cf`, GL-5 (a)). sci's `SvfTable` sticky carry can go. |
| G-D4 (DataTable's fading edge) | Conditional on a sideways scroll, which `fit` (GL-5 (b), rc.1, `101d6f95a`) replaces with a column fold. Comes back as a B27 row (11.3.0) only if atlas keeps a sideways scroll. |
| The caption size (legis 3B-09) | Atlas's, fixed in atlas; no glass row. |
| R-313, the notes half | The CHANGELOG names behaviour in consumer prose, without internal row ids; the train's placement files map each row to its commit. Its items are booked above (haptics F-35; the dock items in 11.3.0; W-B.17's motion in rows 236 and 241, T-25, T-26 and F-29) or shipped (leave-finished, `aa0cf3170`, and its last-frame timing in 11.1.4, `c55b2add5`). |
| R-315 | StillConstellation shipped in rc.3 (`733e52296`); the dwell fold rides rc.5 (the dock-linger lane); 11.2.0 merges to master at its final. Atlas's pin is atlas's. |
| R-319, the notes half | As R-313's notes half; the register half is Z-28's. |
| R-320 | A consumer's workaround markers are the consumer's. Glass's site notes name each carry a site can delete at the release that lands its row. |
| R-321 | Met: 11.1.1 (the exits patch, with the sheet rows) and 11.1.2 (atlas's rows, `9cbb5a314`, and the phone sheet's slide, `cec95c8e5`) are tagged and on npm, each change described in its CHANGELOG entry in consumer prose. |
| R-324 | The theme seat that fissions out and back is the capsule slot (M-26, rc.5 if its critic holds, else the next minor). Moving every consumer dock to GlassDock is each site's. |
| R-328 | The blob run (13.0.0) keeps its own record and does not hold BL open (Z-28). |
| R-340 | Glass's records hold no 2026-11-12 study of 12 precepts and a 30-check rubric (no hit in BL or BM). Atlas names its file and the booking seat places each held fix. |
