# DataTable and Dialog for atlas: the readings, round 6 (O-429 GL-5 (a), (b), (d) and GL-10)

Seat: claude-opus-5-5 (asserted from its own system identity), BUILD round 6, 2026-11-29 from 14:25. It builds B13 of the release train (`driver/RELEASE-TRAIN.md` §5, as §8 and round 2 of `RELEASE-TRAIN-CHECK.md` amend it) against the round-5 critic's four blocking items (`critique.md`): R5-1 (the stuck first cell takes a row's tint in one frame), R5-2 (SITES.md on Home Assistant and gaggle), R5-3 (the reduced fold past its clock in WebKit, with the other delivery unmeasured) and R5-4 (M-5 and M-4 unread in a browser over the phone's patch). The rows are the release train's M-1 to M-7; each has its own patch in `rows/`, and `LANDING.md` gives each one's state and what it stacks with. The design is `DESIGN.md`, the note to atlas `NOTE-atlas.md`, what each site sees `SITES.md`. Round 5's record is kept as `tools/ROOT-r5.md` (its readings stand where this one does not replace them), its rows in `tools/rows-r5/`. This round's data are in `tools/data-r6/`, its logs in `tools/logs-r6/`, its harness in `tools/harness-r6/`.

**The base.** release/11.2.0 is not cut (D12 cuts it at the Nov 30 18:00 freeze), so the base is release/11.1.2 as it stood at the round's start, **c61bad04b** (ports' early five over 952126cf2), read from `~/Programming/.glass-release-1112` with `git log` and `git archive` only, without `docs/`. Nothing on any branch was changed.

**The trees,** each in `trees/` made its own git root, with `node_modules` linked to the main checkout:

- `c5-tb`: the round-5 critic's build of the head with its harness, reused as this round's head (RED); the head has not moved since.
- `r6-work`: the final source: round 5's rows on c61bad04b (the critic's `c5-tc`), then R5-1's change (7826887) and the zero-size plate (f3d89b8).
- `r6-cure`: `r6-work` at 7826887 with the harness switch for stopped widths (`tools/harness-r6/stop-widths.patch`), built; it is the final but for f3d89b8, which changes a path no cell takes (M-4, below).
- `r6-pbase`: the head with the phone's `cure.patch` (14:25, sha256 7a11849e…) and dock-frames' `cure-11.1.2.patch` (10:49, sha256 3536bc14…, its `src` and `tests`), built (RED over the phone).
- `r6-phone`: `r6-pbase` with the rows (`5-M-4.over-phone.patch` for M-4, `4-M-5.patch` as it is for M-5, no stand-in), built.
- `r6-rows`: the head's `src` and `tests`, where `tools/harness-r6/cut-rows.sh` cuts `r6-work` into the rows; its last row is `r6-work`, file for file.

Each was built with the harness's `build-tree.sh` under `guarded` and served by `vite preview` inside each guarded run.

**Engines and lanes.** Playwright 1.61.1: Chromium's headless shell in its software lane (SwiftShader, the renderer recorded in each sheet cell), and WebKit 26.5 ("Apple GPU"), which is not Safari, under `--exclusive webkit`. One browser per run and a new context per cell, both closed in `finally`.

**The judges** are round 5's (`tools/ROOT-r5.md`): every step judged on the 30 Hz clock (`judge-fold.mjs`'s `span30`, `builder-read.mjs`), the probes' own 60 Hz verdicts read again there. Two readers are new: `r6-tint-read.mjs` (each frame's tint on the row and on its first cell, and the tint the first cell shows, its own layer over its ground over the row's: f + (1 − f)(1 − g)·a) and `r6-rm-read.mjs` (the reduced fold: frames that move a width or an opacity, the time from the change to the last, and the largest one-frame width step, in and out of the host's own frame).

## Verdict

- **R5-1 is cured at the root (M-1).** The stuck cell's tint is no longer a gradient image; it is the second of two inset shadows the cell carries in every state, so it eases on the cell's own `box-shadow` transition, the row's clock. In Chromium and WebKit, light and dark, the tint the first cell shows equals the row's on every frame of a hover in, a hover out and a selection, and stays within 0.002 of it while the ground fades on the scroll back. Under Reduce Motion both change in the same frame, in both engines.
- **R5-2 is cured (SITES.md).** Home Assistant's and gaggle's lines are read from what each builds today.
- **R5-3 is read both ways and put to the owner (M-2).** The patch keeps the eased widths. A harness switch reads the stopped widths beside them on the same build, in both engines. In WebKit neither ends within 120 ms of the change: the eased widths end 173 to 340 ms after it in three painted steps (on glass's table the leaving column goes from 137 px to 100, 25 and 0, its opacity to 0.69, 0.16 and 0); the stopped fade runs 89 to 118 ms in six or seven steps at the page's rate once it starts, but it starts 77 to 127 ms after the change, and on a fold the others then take the column's width in one frame, 34.5 to 37.8 px. DESIGN §9 compares the two.
- **R5-4: M-5 and M-4 are read over the phone's cure (14:25) in both engines.** The builder's 13 cells, atlas's phone route with its first open and the eight held closes hold there, and the same cells on that tree without the rows read RED where the head does. M-5 now applies over the phone's cure as it is; its detent half is rebuilt over the phone's `slide.patch` (11.2.0). repin-leave's patch still does not apply on the head, so the three-lane tree does not exist yet, and M-5 and M-4 stay in review.
- **The round-5 critic's should-fix items** are taken (DESIGN §8), the cards' caption excepted (routed).

## The stand-in (row 0): dock-frames' frame step

Unchanged from round 5: `rows/0-stand-in.patch` is dock-frames' `frameStep` and its note in `useSpringMount.ts`, line for line as dock-frames' `cure-11.1.2.patch` (10:49) has them, so the rows apply and run on the head before dock-frames lands. Over dock-frames' patch every row applies with no stand-in (the over-phone tree below has no stand-in). It is not this lane's and does not land from here.

## M-6: DataTable owns its viewport, and its cards keep the table's semantics

- **Cause and cure.** As round 5 (`tools/ROOT-r5.md`, DESIGN §1 to §3). The row is unchanged this round.
- **Readings.** On the head with the phone's cure and dock-frames' patch (`builder-chromium-phone.json`): `cards-table-390`, `cards-grid-390` and `vcards-390` GREEN, `vcards-shrink-390` (the control) RED; on the same tree without the rows every one RED. atlas's phone route there (`r5-chromium-phone.json`, `sheet-390` and `sheet-heavy-390`): the cards from the first visible frame, no frame showing the table, the cards' viewport 390 × 655 at 169 with a range of 111,440 px, a 4,000 px wheel landing at 4,000 with 9 cards mounted and none overlapping; without the rows the table shows on 89 and 69 frames and the virtualizer gets no viewport. WebKit reads the same (`builder-webkit-phone.json`, `r5-webkit-phone.json`): the four table cells as in Chromium, the cards from the first visible frame with the same viewport, range and wheel; without the rows every table cell RED and the table on 76 and 58 frames.
- **Not run.** A screen reader and WebKit's own accessibility tree.

## M-1: the sticky header and first column (R5-1)

- **Cause of R5-1.** The row's tint is `background` on the row with `transition: background-color`. M-1 gave the stuck first cell an opaque ground while the viewport is scrolled sideways and laid the row's tint over it as `background-image: linear-gradient(…)`, which no transition carries (and an image does not interpolate from `none`). So the cell took the tint whole in the frame the hover or selection landed and lost it whole on the way out, while the rest of the row eased over 200 ms; on the scroll back the image went in one frame while the ground faded, so the cell lost its tint and found it again through the fading ground (the round-5 critic's `c5-chromium-*.json`).
- **Cure.** A body row's first cell carries two inset shadows in every state: its rule (`inset -1px 0`, `inset 1px 0` in RTL) and a fill as large as the cell (`inset 0 0 0 100vmax`). Their colours are two custom properties on the cell, transparent at rest; the viewport's `data-scrolled-inline` gives the rule `--border`, and a hovered or selected row gives the fill `--surface-tint-8`. The shadow list keeps its shape, so only colours interpolate, on the cell's own `box-shadow` transition (`--duration-fast`, `--ease-standard`), the timing of the row's own tint. The ground stays `background-color: var(--card)` while scrolled. The header's first cell keeps its two rules. In RTL with both axes scrolled, round 5's corner drew its side rule on its outer edge (the LTR rule won there); it now draws it on the edge the rows pass, as the rest of its column does.
- **Readings** (`r6-tint.mjs`, the round-5 critic's tint cell with each frame's `box-shadow` read: a selectable table of twelve 120 px columns in a 344 × 400 region, scrolled 100 px sideways; `tint-chromium-{light,dark,light-rm}.json`, read with `r6-tint-read.mjs`):

  | tree, scheme | hover in | hover out | a selection | scrolled back to 0, the row selected |
  | --- | --- | --- | --- | --- |
  | head, light | the row 0 to 0.08 over 175 ms, largest step 0.011; the first cell transparent (it does not stick on the head) | the same back | the same | nothing moves |
  | cure, light | the first cell's tint 0 to 0.08 on the row's frames, largest step 0.010 at 65 ms on both, settled by 181 ms; the gap to the row's 0 on every frame | the same back, largest step 0.011, gap 0 | largest step 0.009, gap 0 | the ground 1 to 0 and the cell's layer 0.08 to 0 over 180 ms; the tint the cell shows holds at 0.08, within 0.002 of the row's |
  | cure, dark | largest step 0.009 on both, settled by 169 ms, gap 0 | 0.008, gap 0 | 0.009, gap 0 | as light, within 0.002 |
  | head, light, Reduce Motion | the row 0 to 0.08 in one frame | the same | the same | nothing moves |
  | cure, light, Reduce Motion | the row and the first cell 0 to 0.08 in the same frame, gap 0 | the same, gap 0 | the same, gap 0 | the ground goes in one frame and the tint the cell shows holds at 0.08, gap 0 |
  | WebKit, head, light and dark | the row 0 to 0.08 over 189 to 192 ms, largest step 0.016 to 0.017; the first cell transparent | the same back | the same | nothing moves |
  | WebKit, cure, light | largest step 0.017 on the row and the cell, settled by 187 ms, gap 0 | 0.017, by 197 ms, gap 0 | 0.017, by 210 ms, gap 0 | the ground 1 to 0 and the layer 0.08 to 0 over 190 ms; the tint the cell shows within 0.002 of the row's |
  | WebKit, cure, dark | 0.017, by 198 ms, gap 0 | 0.017, by 192 ms, gap 0 | 0.016, by 196 ms, gap 0 | within 0.001 |
  | WebKit, Reduce Motion, head and cure | the row (and on the cure the cell) in one frame, gap 0 | the same | the same | on the cure the ground goes in one frame, the tint shown holds, gap 0 |

  Round 5's cure, the critic's file read by the same reader: the first cell's layer whole in the hover's first frame (12 ms) while the row stood at 0.0002, a gap of 0.08. Under Reduce Motion glass's reduced-motion layer runs every transition on a zero clock, the row's included, so the ground, the rule and the tint change in one frame with the row; that is O-350's shortfall, which L5 routes to the reduced-motion lane in 11.2.1. `sticky-1440` and `sticky-390` are GREEN on this cure and over the phone's cure in both engines (`builder-{chromium,webkit}-cure-sticky.json`, `builder-*-phone.json`), RED on the head with the phone's cure alone.
- **Not run.** Safari and a phone. RTL in a browser (the RTL rules are checked by reading only).

## M-3: the caption, the row header and the column width

- **Cause and cure.** As round 5. The row's patch changes only in one context line, M-1's tint rule above it.
- **Readings.** The unit tests (the caption in both projections, `th scope="row"` and `role="rowheader"`, the widths on header and body cells); the browser cells read the widths through `fit-1440` (GREEN over the phone's cure) and the fold cells.
- **Not run.** No browser cell reads the caption alone this round (the round-5 critic's Chromium caption cell holds).

## M-5: every spring on `frameStep` (R5-4)

- **Cause and cure.** As round 5: `useSpring` and the detent engine step their loops by `frameStep(now, last)`, imported from `exitClock.ts`, and `useSpringMount` takes its preset as a getter.
- **Over the phone.** The phone's round-7 cure (14:25) takes the compositor slide out of 11.1.2 (the orchestrator's amendment of 14:10) and no longer touches `sheet/detents/use.ts`, so `4-M-5.patch` applies over it as it is, and round 5's over-phone cut is retired (`tools/rows-r5/`). The slide rides 11.2.0 as `audit/phone-scroll/slide.patch` (14:34, sha256 dacdf50b…), over the phone's cure; neither of round 5's M-5 cuts applies over it (the header and two of the loop's stops), so `rows/4-M-5.over-slide.patch` rebuilds the detent half there: the same `frameStep` loop, every `spring?.stop()` the loop's stop.
- **Readings over the phone's cure** (`r6-phone` against `r6-pbase`; first Chromium's software lane on a machine at a load of 25 to 35, then WebKit):
  - atlas's phone route (`sheet-390`): GREEN, the rise's worst step 0.807 of its allowance and the close's 0.989; the same without the rows RED (the table on 89 frames).
  - atlas's first open (`sheet-heavy-390`, the late body, its 90 ms task, a 120 ms stall in the rise and one in the close): GREEN; across the stall in the rise (a 133 ms frame) the Sheet moves 132 px, 0.794 of what the clock covers, and its largest step down is 164 px across 66 ms (0.989). Without the rows RED: 269 px in one 104 ms frame up (1.62 of the allowance) and 520 px across 126 ms down (3.13), the table on 69 frames.
  - The phone's sliding Sheet held to its `leave-finished` (`sheet-held-{escape,scrim,button,back}-390`): GREEN, 87 to 93 frames, monotone, all the way down to 844 px, one `leave-finished` each.
  - In the same cells the detented close takes 483 ms on a smooth run and 577 ms with the 120 ms stall in it (401 and 392 ms without the rows, whose clock skips a stall instead of waiting it out); the rise 468 and 733 ms.
  - WebKit (`r5-webkit-phone.json`, `held-webkit-phone.json`): `sheet-390` GREEN (rise worst 0.981, close 0.973; the close 417 ms), RED without the rows (the table on 76 frames). `sheet-heavy-390` GREEN: 139 px across a 154 ms frame in the rise (0.838 of the allowance), the largest step down 174 px across 37 ms (0.943), the close 516 ms; without the rows RED, 334 px in one 105 ms frame up (2.01) and 563 px across 134 ms down (3.40), the table on 58 frames. The held sliding Sheet: 46 to 51 frames, monotone, down to 844 px, one `leave-finished` each.
- **Over the slide.** The stack (the head, the phone's cure, `slide.patch`, the rows with `4-M-5.over-slide.patch`) type-checks, and the suites pass 291 of 292 (`logs-r6/slide-stack-unit.log`; the failure and three suites that do not load need `demo/`, `scripts/` or `.published-roster`, which that scratch tree does not hold). No browser cell reads it.
- **Not run.** M-5 over repin-leave's patch, which does not apply on the head (`LANDING.md`); keyframes.js's instrument pane on its own page; value.js's and daraksha's presses.

## M-4: the Dialog grows from its opener (R5-4)

- **Cause and cure.** As round 5 (no layer hint). One change this round, the round-5 critic's note: a plate first laid out under a pixel (a teleport target not laid out yet, a body behind a `v-if` with no padding) got no resting box at the open, and the observer returned while the box was null, so it painted at opacity 0 for as long as it stayed open. The plate's ResizeObserver now reads its box when it is null, the dialog is open and it grows from an opener, so the grow plays from there. `dialog-spring.test.ts`, "measures a plate first laid out at under a pixel once it has a size", fails without the change (`logs-r6/m4-zero-red.log`) and passes with it. No browser cell lays a plate out under a pixel, so the builds read below, made before the change, read the same code on every path they take.
- **Readings over the phone's cure** (`builder-chromium-phone.json` against `builder-chromium-pbase.json`, `builder-read.mjs`'s 30 Hz judge):

  | cell | over the phone, with the rows | the same without the rows |
  | --- | --- | --- |
  | `dialog-1440` | GREEN; worst steps 0.741 open, 0.984 close; first frame the 160 × 40 button's box at opacity 0 | RED (no grow) |
  | `dialog-390` | GREEN; 0.584, 0.972 | RED |
  | `dialog-heavy-1440` | GREEN; 0.88, 0.991 | RED, the open's worst step 1.25 of the allowance |
  | `dialog-heavy-390` | GREEN; 0.723, 0.979 | RED |
  | `dialog-deep-1440` | GREEN; 0.751, 0.961 | GREEN |
  | `dialog-rm-1440` | GREEN; 0.805, 0.863 | GREEN |

  WebKit (`builder-webkit-{phone,pbase}.json`): over the phone with the rows the six Dialog cells are GREEN on the 30 Hz clock, worst steps 0.883 to 0.991 on the opens and 0.874 to 0.992 on the closes; the plate's first painted frame is the button's box at opacity 0, and its first visible frame sits 0.039 to 0.051 of the way at that opacity (Chromium's is under 0.001). Without the rows the four origin cells are RED (no grow) and `dialog-deep-1440` and `dialog-rm-1440` GREEN. The table cells read as in Chromium on both trees.

  The probe's own 60 Hz verdicts read RED on all six Dialog cells in Chromium and on the four origin cells in WebKit, as on the head, each on a step the 30 Hz clock covers. atlas's held close over the phone (`held-chromium-phone.json`, `dialog-held-{escape,scrim,button,back}-1440`): 12 to 15 frames, monotone, the last at the button at opacity 0, worst steps 0.99 of the allowance, one `leave-finished` each; the frames there came 60 to 130 ms apart at that load, and every step stayed inside what the clock covers across them. In WebKit: 16 to 19 frames, monotone, the last at the button at opacity 0, worst 0.993 to 0.994.
- **Not run.** M-4 over repin-leave's patch; a GPU-backed Chrome and Safari.

## M-2: `fit` and `@fold` (R5-3)

- **Cause of R5-3.** As round 5: under Reduce Motion the widths ease on a 120 ms clock that steps on `frameStep`; in WebKit each of those frames lays the table out, and the fold's first frame (the clip's render) and the stall after it come first, so the clock needs four or five frames that take 0.19 to 0.36 s.
- **The other delivery, read from a harness switch.** `tools/harness-r6/stop-widths.patch` (not in the rows) adds `?stop=1` to the measurement build: under Reduce Motion a column that folds keeps its width and fades on the same 120 ms clock, then leaves, so the others take its width in one frame; a column that returns takes its width in one frame and fades in. It writes no clip, so the fold renders no content at its start. The patch's eased reading and the switch's run on the same build (`r6-cure`), the same table and the same resize (1,100 to 1,088 px and back).
- **Readings, Chromium** (`fold-chromium-cure.json`, `r6-rm-read.mjs`; times from the host's change):

  | cell, phase | moving frames, the last at | widths | largest one-frame width step | main-thread time per moving frame |
  | --- | --- | --- | --- | --- |
  | eased, glass's table, fold | 14, 132 ms | ease 28 to 132 ms | 23.5 px | median 7.1 ms |
  | eased, glass's, back | 12, 133 ms | 50 to 133 ms | 47.3 px | 7.0 |
  | eased, atlas's layout, fold | 14, 140 ms | 36 to 140 ms | 30.8 px | 2.9 |
  | eased, atlas's, back | 14, 125 ms | 27 to 125 ms | 22.1 px | 3.3 |
  | stopped, glass's, fold | 14, 150 ms | the fade 30 to 126 ms, then the others take the width in one frame at 150 ms | 36.9 px (the cut) | 1.4 |
  | stopped, glass's, back | 13, 125 ms | the cut in the host's own frame, 34.5 px; the fade to 125 ms | 34.5 px | 1.6 |
  | stopped, atlas's, fold | 15, 147 ms | the fade 29 to 127 ms, the cut at 147 ms | 36.7 px | 0.7 |
  | stopped, atlas's, back | 14, 126 ms | the cut in the host's frame, 34.5 px; the fade to 126 ms | 34.5 px | 0.7 |

  The probe's judge reads the eased cells GREEN and the stopped cells RED, as it should: a stopped width moves 34.5 to 36.9 px in one frame, past the step a 120 ms clock allows. The eased fold's largest steps are the clock's own (a 120 ms change over 8 ms frames), each inside its allowance.
- **Readings, WebKit 26.5** (`fold-webkit-cure.json`, the same cells in one hold of the lock at 15:28):

  | cell, phase | moving frames, the last at | what moves | largest one-frame width step | main-thread time per moving frame |
  | --- | --- | --- | --- | --- |
  | eased, glass's table, fold | 3, 173 ms | widths and opacity at 84, 123 and 173 ms: the leaving column 137 to 100, 25 and 0 px, opacity 0.69, 0.16, 0 | 74.8 px | median 20 ms, max 36 |
  | eased, glass's, back | 3, 221 ms | at 115, 167 and 221 ms | 72.7 px | 20, max 38 |
  | eased, atlas's layout, fold | 3, 301 ms | at 108, 173 and 301 ms | 74.7 px | 56, max 61 |
  | eased, atlas's, back | 3, 340 ms | at 122, 203 and 340 ms | 72.6 px | 62, max 65 |
  | stopped, glass's, fold | 7, 226 ms | the fade on 6 frames from 77 to 166 ms (0.69, 0.25, 0.12, 0.05, 0.01, 0), frames 15 to 24 ms apart; the cut 60 ms later | 36.9 px (the cut, at 226 ms) | 11, max 16 |
  | stopped, glass's, back | 8, 216 ms | the cut at 32 ms, the column at opacity 0; no frame for 95 ms; the fade on 7 frames from 127 to 216 ms (0.31 to 1) | 37.8 px (the cut) | 11, max 87 (the frame after the cut) |
  | stopped, atlas's, fold | 7, 267 ms | the fade from 116 to 234 ms; the cut at 267 ms | 36.6 px | 6, max 60 |
  | stopped, atlas's, back | 7, 199 ms | the cut in the host's own frame (34.5 px); the fade from 110 to 199 ms | 34.5 px | 6, max 7 |

  So in WebKit neither delivery ends within 120 ms of the change. The eased widths lay the table out on each frame (20 ms of main-thread time a frame on glass's table, 56 to 62 on atlas's layout, whose virtualizer measures its rows as the lead rewraps), so the 120 ms clock plays as three steps over 90 to 220 ms after the first, each a fifth to a half of the way. The stopped fade restyles the column's cells only: once it starts it runs 89 to 118 ms in six or seven steps at the page's rate (6 to 11 ms a frame), within its clock. But it starts 77 to 127 ms after the change (the host's resize and the fold's own first render come first, as for the eased widths, whose first moving frame is at 84 to 122 ms), and its cut moves every other column 34.5 to 37.8 px in one frame, on a fold 33 to 60 ms after the fade's last frame. The eased reading here (three steps, 173 to 340 ms) is shorter than round 5's (four or five steps, 0.19 to 0.36 s), and its steps are larger for it.
- **P5's text** (DESIGN §9) now gives the stall after the fold's first frame and both runs' range of the frames after it, as the round-5 critic read them: on glass's table the first frame 30 to 63 ms, no frame for 47 to 76 ms, then 9 to 22 ms a frame.
- **Unit tests.** The fold's tests read the frame on the moving column's cells (inline size, opacity), no fold property on the viewport, no frame left on a cell at rest, and the hold of a re-declared column. No unit test reads the reduced clock; the browser cells do (round 5's bullet said otherwise).
- **Not run.** A table laid out on each frame in Safari; WebKit at 120 Hz; the stopped delivery at a grain switch (a re-declared width cuts at once there).

## M-7: a table that fits passes a vertical swipe to the page; a wider one pans

Unchanged from round 5 (`tools/ROOT-r5.md`): no code of its own, read in Chromium with CDP touch swipes. Playwright's WebKit cannot synthesize a finger, so WebKit, Safari on a phone and a real finger are not run.

## Stacking over the other lanes

`LANDING.md` has the table: every row applies on c61bad04b with `git apply`; over the phone's cure and dock-frames' patch every row applies with no stand-in (M-4 as its over-phone cut) and the suites pass 306 of 308, the two failures (`springTokenMirror`, for want of dock-frames' `scripts/` hunk) the same on that tree without the rows (`logs-r6/stack-r6-{phone2,pbase}-unit.log`); over the phone's slide M-5 takes its over-slide cut; repin-leave's patch (14:02) applies neither on the head nor over the phone.

## Units and types

- **Each row** on the one before it, on c61bad04b (`logs-r6/stage-*.log`): the stand-in, M-6, M-1, M-3, M-5, M-4 and M-2 each type-check clean (`vue-tsc -p tsconfig.src.json`) and pass the row suites present at that row: 92, 97, 100, 103, 107, 118 and 123 tests.
- **M-6, M-1 and M-3 alone** on the head, no stand-in: clean, and 47 of 47 in the table suites (`logs-r6/m6m1m3-*.log`).
- **`cure.patch`** applied to c61bad04b equals `r6-work`'s `src` and `tests`, file for file.

## The runs

Times are local, 2026-11-29. Every build, server, probe and test ran through `guarded`. The kernel zone read 14.9M to 15.6M through the round, under the 16M refusal.

- **Builds**, 14:33 to 14:38: `r6-cure`, `r6-phone`, `r6-pbase` (about 2 s of vite each, under the guard's heavy slot).
- **Chromium**, three guarded steps from 14:40 (each waited for a browser slot first): the tint and sticky cells (done 14:45), the reduced fold cells (14:45), the over-phone cells (done 14:47). Each step served its trees inside its guarded call, so the guard stopped them with it.
- **WebKit**, queued at 14:40:52 for one hold (`tools/harness-r6/r6-chain.sh webkit`): it waited 47 minutes for the lock behind other sessions' WebKit runs, held it from 15:27:38 to 15:29:55, and ran every cell it carried: the tint cells light, dark and reduced on the head and the cure, the sticky cells, the reduced fold cells eased and stopped, and the over-phone cells (the builder's 13 on both trees, `sheet-390`, `sheet-heavy-390`, the eight held closes). While it waited, the Chromium steps ran; neither ran beside the other. Nothing was refused, stopped or retried.

## The trees

This round's trees were under `trees/` (which `.gitignore` keeps out of git): `r6-work`, `r6-cure`, `r6-phone`, `r6-pbase`, `r6-rows`, `r6-rowsout` and `r6-harness`. `r6-rowsout` is deleted and logged. After the WebKit hold I took the `node_modules` links out of the other five and tried to delete all six; the session's permission check refused the removal, so they are still there (about 140 MB together: `r6-work` 27M, `r6-cure` 31M, `r6-phone` 32M, `r6-pbase` 32M, `r6-rows` 16M, `r6-harness` 340K) and are not in `DELETED.tsv`. Every reading is taken and every harness file is kept in `tools/harness*/` (the frame reader used for M-2's WebKit table is `tools/harness-r6/fold-frames.mjs`), so they can go with no loss. `tools/harness-r6/` holds the harness and the switch, so every tree can be rebuilt from it and the patches.

## Not measured

- Safari, a phone, a real finger, a screen reader, and WebKit's own accessibility tree.
- A GPU-backed full Chrome; this round ran Chromium's software lane only (round 5's GPU-lane readings stand for M-4's grow).
- atlas's `check:boxes` (round 5's reasons hold: running it means installing this build into a consumer).
- Any tree with repin-leave's patch, which does not apply on the head.
- The rows over the phone's `slide.patch` in a browser.
- D15's `detents.patch`: atlas's (d) is not rooted, so it is not taken.
