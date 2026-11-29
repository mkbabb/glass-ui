# DataTable and Dialog for atlas: the readings (O-429 GL-5 (a), (b), (d) and GL-10)

Seat: claude-opus-5-5 (asserted from its own system identity), BUILD round 3, 2026-11-28. It answers the SCI critic's round-2 items in `critique-sci.md`: R2-1 (atlas's close never plays), R2-2 (`fit` folds a column in one frame) and R2-3 (the browser witnesses were not reproduced). The design is `DESIGN.md`, whose §8 says how each item was cured; the note is `NOTE-atlas.md`. Round 2's data are in `tools/data/` and its record is this file's previous version in git. This round's data are in `tools/data-r3/` and its logs in `tools/logs-r3/`.

**Builds.** Three trees, each a `git archive` with `node_modules` linked to the main checkout:

- `r3-base` is release/11.1.1 as it is (RED). The branch is at 82d8691c8, and its `src/`, `tests/`, `demo/` and `package.json` are unchanged since f4a6ccaca, the commit DESIGN names.
- `r3-cure` is release/11.1.1 with this round's `cure.patch` (GREEN).
- `r3-cure2` is release/11.1.1 with round 2's `cure.patch`. It is the control for the fold: there a column leaves in one frame.

Each tree is built with `tools/harness/build-tree.sh` (the demo's own build, with the witness pages at `/?am=<mode>`), served by `vite preview` on 5381, 5382 and 5383, and driven by `tools/harness-r3/r3-round.sh`.

**Engines.** Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. Desktop contexts at 1440 × 900 and 390 × 844, with mouse and wheel input. No phone, no touch, no screen reader. One browser per run and a new context per cell, both closed in `finally`. Every build, server and probe ran under `guarded`, and every WebKit probe under `--exclusive webkit`. The machine was shared. In the fold cells Chromium painted every 7 to 17 ms and WebKit every 15 to 45 ms. In the Dialog cells Chromium often painted 10 to 20 frames a second, and through the reduced-motion fold WebKit painted every 90 to 200 ms.

**The witness.** Four probes, each with its page in the demo build. Every frame is read after its rendering update, in a task posted from the rAF callback.

- The builder's 13 cells, unchanged from round 2: `tools/harness/probe.mjs` and `app/Page.vue`, with atlas's virtualizer copied into `app/atlas/`. Read with `node tools/harness/readings.mjs tools/data-r3/builder`.
- The critic's cells: atlas's close as it is and held, `fit` across a mount, a swap of columns and a resize, atlas's phone route, and an interrupted open. `tools/harness-sci/sci-probe.mjs` and `SciPage.vue`, read with `node tools/harness-sci/sci-read.mjs tools/data-r3`.
- Round 3's cells: atlas's close by each route at 1440 and 390, and the 7-to-6 fold from a resize, a grain switch and a drag, under reduced motion, and on atlas's layout. `tools/harness-r3/r3-probe.mjs` and `R3Page.vue` (their headers list the cells), read with `node tools/harness-r3/r3-read.mjs tools/data-r3`.
- The resize observers on atlas's phone route: `tools/harness-r3/diag-ro.mjs`.

## Verdict

- **R2-1 is cured in the note, and glass's part holds.** In atlas's structure (`v-if="entry"`, `open = entry != null`, the close going Back), the plate leaves the page in the close's own flush, before any exit frame. That holds on 11.1.1 and on the cure, at 1440 and in the phone's Sheet, in both engines. Held until `leave-finished` (the note's step 8), the plate plays its exit on every route: Escape, a press outside, the close button and Back. On the cure it returns to the door in 16 to 18 moving frames, its last frame within 3.8 % of the way from the button, and every step stays inside the exit clock's bound. The Sheet slides to the screen's foot. `leave-finished` fires once per close on every route. Nine unit tests read it on `DialogContent` and `SheetContent` for each route, and they pass on 11.1.1 as on the cure (§3).
- **R2-2 is cured in glass.** At the 7-to-6 edge (a 1,088 px host), the column that no longer fits closes and fades while the others widen, and a returning column opens the same way. The motion runs 0.54 to 0.64 s, and the column leaves at under 0.6 px and opacity 0. This holds from a resize, a drag across the edge, a grain switch that re-declares every figure column's width, and on atlas's table layout with its virtualizer, in both engines. No frame overflows the viewport, and no step between two painted frames is larger than the spring moves in the frames it spans (the nearest is 0.932 of its allowance). In the grain switch's own frame no width moves (0 to 0.25 px). Under reduced motion the change takes 136 to 144 ms in Chromium. At rest every header cell and the first eight rows' cells equal round 2's to the pixel, in every cell; only atlas's virtualizer total can end a line (22 px) apart. During the motion, atlas's virtualizer shows a row overlapping its neighbour, or a gap of a line, on 1 to 5 frames of each motion, against 0 to 2 for the fold in one frame. Round 2's cure, read by the same judge, drops the column in one frame in every phase (§4).
- **R2-3 is cured: every cell ran in both engines.** The builder's 13 cells read as in round 2, except that 11.1.1's deep-link cell is GREEN in WebKit this time (§1). The critic's cells ran on both trees: the held close returns to the door, the interrupted open stays inside its bounds, and `fit` paints no overflow across a mount, a swap and a resize (§2, §4). On atlas's phone route the cards' scroller takes the Sheet's free height and holds the full range, and a 4,000 px wheel lands. But the first two frames of the Sheet's rise show the table before the cards, and a "ResizeObserver loop" notice is logged as the content narrows (§5; DESIGN §9 puts the first frames to the owner).
- **Unit tests.** On the cure, 24 suites pass, 254 tests. The cure's tests on 11.1.1's `src` fail 18, every new or changed DataTable, Dialog origin and spring test, and pass the held-close tests. `src` type-checks (§6).
- **The patch** is +1,902 −252 over 19 files. It applies to release/11.1.1 and makes the cure tree's `src/` and `tests/` byte for byte. Over the 11.1.2 lane's patch, every hunk applies except the styles.css context hunk DESIGN §7 names (§7).

## 1. The builder's 13 cells

| cell | Chromium base | Chromium cure | WebKit base | WebKit cure |
| --- | --- | --- | --- | --- |
| sticky-1440 | RED | GREEN | RED | GREEN |
| sticky-390 | RED | GREEN | RED | GREEN |
| fit-1440 | RED | GREEN | RED | GREEN |
| cards-table-390 | RED | GREEN | RED | GREEN |
| cards-grid-390 | RED | GREEN | RED | GREEN |
| vcards-390 | RED | GREEN | RED | GREEN |
| vcards-shrink-390 | RED | RED | RED | RED |
| dialog-1440 | RED | GREEN | RED | GREEN |
| dialog-390 | RED | GREEN | RED | GREEN |
| dialog-heavy-1440 | RED | GREEN | RED | GREEN |
| dialog-heavy-390 | RED | GREEN | RED | GREEN |
| dialog-deep-1440 | GREEN | GREEN | GREEN | GREEN |
| dialog-rm-1440 | GREEN | GREEN | GREEN | GREEN |

The cells are round 2's, and so are their readings, number for number, where the readings do not depend on frame timing:

- **Sticky.** A 2,897 px table, 20 columns and 120 rows, in a 480 px tall region, after a wheel of 1,500 down and 800 across. On the cure the viewport holds `scrollTop` 1,500 and `scrollLeft` 800. The host and the page stay at 0, and the header, the corner and a row's first cell sit at the region's edges to the pixel. They are the topmost elements under the header and the first column, and their ground is transparent at rest. On 11.1.1 the host scrolls 1,500 and the header sits at −1,500.
- **Fit at 1440.** On the cure, 7 header columns (1 + ⌊(1,202 − 256) / 139⌋), client and scroll width 1,202, and m7 to m19 reported. On 11.1.1, 20 columns and a scroll width of 2,897.
- **The cards at 390.** In Chromium's tree, the cure's cards are a `table` (or a `grid`) named "Schools by district", with 7 rows: a header row of five `columnheader`s, and per card a `rowheader` and four cells. In 11.1.1 they are ignored, with role `none`. WebKit's ARIA snapshot reads the same structure on the cure, and on 11.1.1 loose text with term and definition pairs.
- **The virtualized cards.** On the cure, 300 cards in a 344 × 600 host keep the virtualizer's total of 32,850 px as their scroll range. A 4,000 px wheel lands at 4,000 with 5 cards mounted (rows 8 to 12), 8 px gaps and no overlaps. The control, with the list's shrink given back, has a scroll range of 3,912 and stops at 1,632. On 11.1.1 the virtualizer mounts nothing.
- **The Dialog.** The bounds are one 60 Hz frame of each clock, as a share of the travel: panel 0.1185, present 0.1712, panel exit 0.0762, present exit 0.1057. On the cure the plate's first painted frame is at 0.030 of the way from the button. The open rebounds by 14.7 px of width on the 512 px plate and by 45.8 × 33.2 px on atlas's plate, and every step stays inside its bound in every cell. The largest step of all is the spring's own at its peak speed on an ordinary frame: 78.4 px of centre in 6.2 ms in Chromium (0.933 of the bound) and 79.9 px in 16 ms in WebKit (0.953). 11.1.1 blooms in place: its step exceeds the bound in four of six Chromium cells (the worst is 1.658, across a 90.6 ms frame) and in two WebKit cells (1.267 and 1.049).
- **dialog-deep-1440 on 11.1.1 in WebKit** read RED in round 2 by one opacity step of 1.066 of the bound. This round its worst step is 0.917, so it reads GREEN. The step depends on frame timing, and the bloom stays in place in both rounds.

## 2. The Dialog's heavy cells and the critic's Dialog cells

**The heavy cells.** A body that arrives 100 ms after the click and runs a 90 ms task, then a 120 ms task in the entrance and another in the close. On atlas's plate on the cure, the step across each long frame is:

| run | entrance | close | entrance took |
| --- | --- | --- | --- |
| Chromium cure, heavy-1440 | 68.9 px of centre across 67 ms (0.822 of the bound), 49.5 px across 76 ms, 39.8 px across 104 ms | 53.7 px across 87.6 ms (0.993) | 2,962 ms, 60 frames |
| WebKit cure, heavy-1440 | 72.0 px across 97 ms (0.858), 34.5 px across 125 ms | 44.1 px across 129 ms (0.816) | 898 ms |
| Chromium cure, heavy-390 | 27.1 px across 80 ms (0.761) | 20.0 px across 114 ms (0.870) | 713 ms |
| WebKit cure, heavy-390 | 30.8 px across 93 ms (0.865) | 16.9 px across 132 ms (0.734) | 674 ms |

No step is larger than one 60 Hz frame of the spring can move. Where frames are slow, the spring runs slower: Chromium took 3.0 s for the entrance on atlas's plate.

**The critic's cells** (`SciPage.vue`):

- **atlas-1440**, atlas's structure as it is. Back unmounts the plate with no close frame, on both trees in both engines.
- **atlas-hold-1440**, the entry held until `leave-finished`. 11.1.1 closes in place in 13 to 14 frames, fading to 0.023 (Chromium) and 0.008 (WebKit). The cure returns to the door in 16 frames in Chromium and 17 in WebKit, its last frame at 0.035 and 0.031 of the way from the button. Its first painted open frame is at 0.03, 193 × 64 px from the 160 × 40 button.
- **interrupt-1440**, a close during the entrance and an open during the exit, on a 512 px plate. On the cure no opacity step exceeds the panel bound in either engine, and the largest centre step is 77.5 px (Chromium) and 79.8 px (WebKit). The close's last frame is at 0.048 and 0.008 of the way. 11.1.1 has 1 opacity step over the bound in Chromium and 3 in WebKit (the largest 0.158 against 0.1185).

## 3. atlas's close (R2-1)

The `r3-dialog` page rebuilds atlas's `DataDialog`. The door pushes `?browse=` and hands its element to the view, `entry` is read back on `popstate`, `open` is `entry != null`, and the close goes through `history.back()`. `hold=0` renders from the live entry, as atlas does today. `hold=1` renders from the last view until `leave-finished`, as the note's step 8 asks. `phone=1` is the 390 route, a bottom `SheetContent` at detents [1].

For each close, the table gives the frames from the close to the leave (and how many of them moved). For the dialog it also gives the first and last moved frame as a share of the way from the button (1 is the plate at rest) and the worst step against the exit clock's bound. For the Sheet it gives where its last frame stood.

| run | route | the dialog at 1440 | the Sheet at 390 |
| --- | --- | --- | --- |
| Chromium 11.1.1 | as it is | gone after the close's flush, 0 frames | gone after the flush, 0 frames |
| | Escape | 14 (13), in place, fading to 0.014; 1.351 | 89 (88), to the foot (top 844) |
| | outside | 13 (12), in place, to 0.027; 1.349 | 87 (86), to the foot |
| | button | 15 (11), in place, to 0.034; 1.350 | 90 (88), to the foot |
| | Back | 14 (12), in place, to 0.001; 1.352 | 86 (86), to the foot |
| Chromium cure | as it is | gone after the flush (1 frame, unmoved) | gone after the flush, 0 frames |
| | Escape | 17 (16), 0.951 to 0.001; 0.994 | 88 (87), to the foot |
| | outside | 20 (18), 0.978 to 0.036; 0.994 | 90 (89), to the foot |
| | button | 20 (16), 0.986 to 0.017; 0.992 | 93 (90), to the foot |
| | Back | 17 (16), 0.984 to 0.038; 0.994 | 91 (91), to the foot |
| WebKit 11.1.1 | as it is | gone after the flush, 0 frames | gone after the flush, 0 frames |
| | Escape | 13 (12), in place, to 0.011; 1.271 | 50 (50), to the foot |
| | outside | 14 (12), in place, to 0.024; 1.341 | 52 (52), to the foot |
| | button | 16 (11), in place, to 0.065; 1.320 | 53 (50), to the foot |
| | Back | 13 (12), in place, to 0.018; 1.328 | 52 (52), to the foot |
| WebKit cure | as it is | gone after the flush, 0 frames | gone after the flush, 0 frames |
| | Escape | 17 (16), 0.953 to 0.038; 0.951 | 49 (49), to the foot |
| | outside | 17 (16), 0.962 to 0.031; 0.968 | 51 (51), to the foot |
| | button | 22 (16), 0.951 to 0.029; 0.955 | 54 (50), to the foot |
| | Back | 18 (17), 0.971 to 0.005; 0.940 | 51 (51), to the foot |

- **Atlas's structure as it is.** The plate is out of the page after the close's flush and at the next frame, on both trees in both engines and at both sizes (the page records it at each `popstate`).
- **Every close** fires `leave-finished` once, moves monotonically, and leaves `?browse=` cleared from the address.
- **Held on the cure,** the dialog's move is the same share on every channel (centre, width, height and opacity), since the frame is linear in the mount position. Held on 11.1.1, the dialog closes in place, because 11.1.1 reads no origin, and its steps exceed the bound, because its clock is unbounded. The verdicts are RED for 11.1.1's held dialog and GREEN for every held cell on the cure and for 11.1.1's held Sheet.
- **The outside press** lands on the scrim at the first point where the probe finds it topmost: (4, 4), and (4, 836) in WebKit's Sheet cells.
- **The unit tests** (`tests/components/dialog/dialog-held-close.test.ts`, 9 tests) are the same structure in the test environment. The live value loses the plate in the close's own tick. Held, `DialogContent` and `SheetContent` each play the exit and emit `leave-finished` once, on Escape, a press outside, the close control and a route pop.

## 4. The fold (R2-2)

**The cells.** Each is a `fit` table in a 480 px host: a 16 rem lead and 19 figure columns. `w=` sets the host's width and `fig=` the figure columns' declared width.

- `fold-resize`: the host goes from 1,100 to 1,088 px (7 columns to 6) and back.
- `fold-grain`: at 1,088 px, every figure column is re-declared from 138 to 150 px and back, under the same keys, as a grain switch that changes `figureCh` does.
- `fold-drag`: the host goes from 1,100 to 1,076 px a pixel a frame, and back.
- `fold-rm`: `fold-resize` under `prefers-reduced-motion`.
- `fold-atlas`: `fold-resize` and then `fold-grain` on atlas's table layout. Each row is its own fixed table, the rows are placed by atlas's `useVirtualWindow` over 300 rows, the lead wraps, and the widths are the note's step 3.

**The judge** (`judgeFold` in `r3-probe.mjs`, re-run on every run's frames by `r3-read.mjs`). A phase holds when all of these hold:

- No frame's table is wider than its viewport.
- A leaving column's last width and an arriving column's first are at most 1.5 px.
- At least three frames move.
- Every step between two painted frames is within its allowance. The allowance is the bound × the painted width of a figure column beside the moving one × the frames the step spans + 0.5 px.

The bound is what one 60 Hz frame of the clock in play moves, as a share of its travel: the `dock` spring, or the reduced clock. The page computes it from glass's own rows. The width of the column beside the moving one stands for the moving column's full width, since the spring's travel is a share of that. A step where the host's width changed is the host's own, and is not judged. In a grain switch, the switch's own frame is read apart: it should move nothing.

**Two corrections to the frames.** Both are made in the reader, from the frames as recorded.

- **Late reads.** WebKit sometimes runs the next frame before the task posted from the rAF callback, so that task reads the next frame. The sampler counts frames (`fc`), so a step is judged over the frames it spans. "Read late" in the table counts these. Round 2's tree and the base tree were read before the counter, so there a run of readings under one stamp is taken as that many frames.
- **The 2^25 width.** WebKit reports a header cell whose width is 0 as 33,554,432 px wide while the table does not overflow. Such a cell is read as the viewport less the other columns.

**The readings on the cure.** "Moving" counts frames with a column in motion. "Left at" and "in at" give the moving column's width and opacity on its last or first frame. The step nearest its allowance is given as px (frame ms) / allowed px.

| run | cell, phase | readings (moving) | moving ms | left at / in at | swap frame's largest step | step nearest its allowance |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium | resize, fold | 92 (64) | 571 | left 0.05, o 0 | | 14.53 (13.3) / 20.39 = 0.713 |
| | resize, back | 90 (65) | 584 | in 0.08, o 0 | | 17.42 (14.1) / 21.91 = 0.795 |
| | grain, fold | 85 (59) | 585 | left 0.05, o 0 | 0 | 18.63 (17) / 20.72 = 0.899 |
| | grain, back | 81 (58) | 600 | in 0.05, o 0 | 0.05 | 18.25 (15.4) / 21.81 = 0.837 |
| | drag, in | 102 (64) | 567 | left 0.03, o 0 | | 5.56 (16.4) / 21.81 = 0.255 |
| | drag, out | 100 (63) | 604 | in 0.03, o 0 | | 8 (15.5) / 20.29 = 0.394 |
| | reduced, fold | 69 (10) | 136 | left 0.14, o 0 | | 39.55 (16.5) / 54.9 = 0.720 |
| | reduced, back | 67 (9) | 144 | in 0.08, o 0 | | 48.32 (15.6) / 55.85 = 0.865 |
| | atlas, fold | 103 (74) | 561 | left 0.59, o 0 | | 9.09 (8.3) / 20.51 = 0.443 |
| | atlas, back | 102 (73) | 556 | in 0.61, o 0 | | 10.25 (10.3) / 22.36 = 0.458 |
| | atlas, grain fold | 102 (70) | 544 | left 0.58, o 0 | 0 | 14.68 (16.7) / 19.96 = 0.735 |
| | atlas, grain back | 105 (75) | 554 | in 0.58, o 0 | 0.06 | 10.4 (9.3) / 21.39 = 0.486 |
| WebKit | resize, fold | 53 (33), 5 read late | 618 | left 0, o 0 | | 33.98 (40, 2 frames) / 40.68 = 0.835 |
| | resize, back | 50 (32), 6 read late | 644 | in 0, o 0 | | 40.36 (43, 2 frames) / 43.53 = 0.927 |
| | grain, fold | 53 (32), 5 read late | 618 | left 0, o 0 | 0 | 36.7 (42, 2 frames) / 41.16 = 0.892 |
| | grain, back | 39 (31), 5 read late | 627 | in 0, o 0 | 0 | 38.97 (41, 2 frames) / 43.83 = 0.889 |
| | drag, in | 59 (32), 6 read late | 615 | left 0, o 0 | | 1.51 (22) / 22.01 = 0.069 |
| | drag, out | 57 (29), 6 read late | 639 | in 0, o 0 | | 6.11 (38, 2 frames) / 39.34 = 0.155 |
| | reduced, fold | 21 (7), 1 read late | 694 | left 0.06, o 0 | | 74.75 (175, 2 frames) / 110.87 = 0.674 |
| | reduced, back | 14 (6), 2 read late | 630 | in 0, o 0 | | 38.52 (88) / 57.16 = 0.674 |
| | atlas, fold | 56 (36), 2 read late | 628 | left 0, o 0 | | 33.95 (38, 2 frames) / 40.64 = 0.835 |
| | atlas, back | 47 (35), 2 read late | 609 | in 0, o 0 | | 20.5 (17) / 22 = 0.932 |
| | atlas, grain fold | 49 (36), 2 read late | 564 | left 0, o 0 | 0 | 31.92 (29, 2 frames) / 40.9 = 0.780 |
| | atlas, grain back | 49 (36), 2 read late | 580 | in 0, o 0 | 0.25 | 16.88 (17) / 21.16 = 0.798 |

- **Every phase holds,** and no frame overflows the viewport.
- **The reduced clock** takes its 120 ms in at most one 60 Hz frame per frame, as every glass clock now does, so it spans 8 to 10 frames. Chromium painted those at about 60 Hz. WebKit painted them every 88 to 200 ms in that stretch, so its reduced fold took 0.6 to 0.7 s.
- **Round 2's cure** fails every phase in both engines. The column leaves at its full width (138.4 to 140.3 px) and opacity 1, in one frame. In the grain switch, every figure column steps 17.6 to 23.8 px in the switch's frame.
- **11.1.1** has no `fit`. Nothing folds, and atlas's layout overflows the viewport in every frame (76 and 81 frames in Chromium, 43 and 42 in WebKit).

**The frame series at the edge.** The columns are a figure column beside the moving one, then the moving column, then the moving column's opacity. Chromium, the cure, `fold-resize`, the fold:

```
  0 ms  7 columns  140.27 | 140.33  o 1     before
  7 ms             139.00 | 137.00  o 1     the host narrows 12 px; every column gives its share
 39 ms             139.63 | 132.72  o 0.95
 65 ms             143.06 | 109.19  o 0.76
 95 ms             147.72 |  77.33  o 0.52
132 ms             152.66 |  43.58  o 0.29
175 ms             156.34 |  18.33  o 0.12
219 ms             158.16 |   5.94  o 0.04
265 ms             158.88 |   1.00  o 0.01
                   6 columns at 159.02 once the spring settles (the column leaves at 0.05 px, o 0)
```

The same cell on round 2's cure: `0 ms 7 columns 140.27 | 140.33`, then `10 ms 6 columns 159.02`.

Chromium, the cure, `fold-grain`, the fold:

```
  0 ms  7 columns  138.50 | 138.56  o 1     before
  6 ms             138.50 | 138.56  o 1     the switch: every figure column re-declared at 150 px; nothing moves
 45 ms             139.59 | 132.17  o 0.95
 91 ms             147.58 |  85.53  o 0.60
140 ms             155.48 |  39.38  o 0.27
199 ms             160.09 |  12.44  o 0.08
258 ms             161.88 |   2.03  o 0.01
303 ms             162.22 |   0.05  o 0
```

On round 2's cure: `0 ms 7 columns 138.50`, then `9 ms 6 columns 162.22`. The figure columns ease from 138.5 to 162.2 px: 150 px is their declared width, and the automatic layout spreads the spare width of the 1,088 px viewport over them.

WebKit, the cure, `fold-resize`, the return. The 16 ms frame's moving column reads 33,554,432 and is taken as 0:

```
  0 ms  6 columns  159.03
 16 ms  7 columns  160.78 |   0     o 0     the host widens 12 px; the column enters at 0
 79 ms             159.63 |   7.92  o 0.05
149 ms             151.17 |  65.83  o 0.44
208 ms             144.86 | 109.00  o 0.75
260 ms             141.84 | 129.58  o 0.91
324 ms             140.50 | 138.83  o 0.99
390 ms             140.28 | 140.28  o 1
```

Chromium, the cure, `fold-rm`, the fold: `5 ms 139 | 137 o 1` (the host), `40 ms 132.08 o 0.95`, `58 ms 100.11 o 0.69`, `81 ms 40.36 o 0.26`, `104 ms 13.19 o 0.08`, `128 ms 1.88 o 0.01`, `141 ms 0.14 o 0`, `157 ms 6 columns 159.02`.

The full series for every run are printed by `r3-read.mjs`.

**atlas's layout and virtualizer.** atlas's lead wraps (`wrap-anywhere`), so as the columns before the moving one widen frame by frame, a district name can rewrap and change its row's height by a line (22 px). atlas's `useVirtualWindow` places the rows from sizes measured by a ResizeObserver, so the rows below a row whose height changed take their new places on the next frame. On that frame one row overlaps its neighbour or leaves a gap of a line. Painted frames with an overlap or a gap between two of the first rows:

| run | fold | back | grain fold | grain back |
| --- | --- | --- | --- | --- |
| Chromium cure | 4 (overlap 46.2, gap 22.1) | 5 (22.1, 22.1) | 2 (gap 22.1) | 2 (overlap 22.1) |
| WebKit cure | 3 (46.2, 22.1) | 5 (22.1, 22.1) | 1 (gap 22.1) | 2 (overlap 22.1) |
| Chromium, round 2's cure | 1 (overlap 24.1) | 0 | 1 (gap 22.1) | 1 (overlap 22.1) |
| WebKit, round 2's cure | 1 (overlap 24.0) | 0 | 1 (gap 22.1) | 2 (22.1, 22.1) |

The 46 px overlap is on the host's own frame, where every column narrows at once. Round 2's cure reads 24 px on its one frame, where the column also leaves. The motion spreads the rewraps over its frames, so 1 to 5 frames of each motion show a one-line overlap or gap, against 0 to 2 for the fold in one frame. The last frame of every phase has none.

**The boxes at rest,** against round 2's cure. After each phase settles, the reader compares every header cell's box and the first eight rows' cells' boxes, with the folded keys. In every cell, phase and engine they are equal, with a largest difference of 0 px: 7 headers and 288 numbers before and after a return, 6 headers and 252 numbers after a fold, the same folded keys. One reading differs: the scroll height of atlas's viewport, which is the virtualizer's total over 300 rows.

| run | start | fold | back | grain fold | grain back |
| --- | --- | --- | --- | --- | --- |
| Chromium cure / round 2's | 13,291 / 13,291 | 13,203 / 13,181 | 13,291 / 13,291 | 13,247 / 13,225 | 13,291 / 13,269 |
| WebKit cure / round 2's | 13,291 / 13,291 | 13,202 / 13,180 | 13,291 / 13,291 | 13,247 / 13,225 | 13,291 / 13,269 |

The virtualizer keeps each row's last measured size after the row leaves its window, so its total sums rows measured at different widths. Rows measured mid-motion and then unmounted keep that measure until they are scrolled to again. The cure's total ends 22 px (one line) above round 2's after three of the four phases. Neither is the total at the new width, which no reading here measures.

**The critic's fit cell** (`fit-1440`). A 1,202 px host with a 16 rem lead and 19 columns at 139 px. It is mounted, swapped to the next grain's columns (new keys, 160 px), stepped to 1,088 px, then narrowed 4 px a frame to 880.

- **On the cure, no painted frame overflows in any phase** in either engine.
- **The mount** paints 7 columns from its first painted frame. The reading taken in the rAF callback before that frame's layout once saw 20, but that layout never painted.
- **After the swap** the count goes from 7 to 6 as the fold ends, with the lead unchanged (291.4 px) in that frame. In WebKit the fold was still moving when the phase's 700 ms ended.
- **The slow drag** goes from 6 columns to 5. The lead moves at most 6.9 px between painted frames in Chromium, and 11.3 px in WebKit across frames of 13 to 67 ms, while the host narrows 4 px a frame. The one larger step, 27.6 px of lead in WebKit, comes with the host's own 114 px step.
- **11.1.1** overflows in every painted frame of every phase.

## 5. atlas's phone route (R2-3)

`sci-sheet` at 390 × 844: a door opens a `Dialog` with a bottom `SheetContent` at detents [1]. Its browser section uses the note's grid rows and holds a DataTable that is `responsive`, `role="grid"` and `fit`. atlas's `useVirtualWindow` runs over 2,000 rows of 12 columns through `viewportRef` and `rowRef`, with the note's step 5 card rules and 8 px gap.

| run | at rest | after a 4,000 px wheel | first visible frame | frames showing the table |
| --- | --- | --- | --- | --- |
| Chromium cure | viewport is the cards, 390 × 655 at top 169; range 109,511 (the virtualizer's total); 6 mounted | `scrollTop` 4,000; 9 mounted (rows 9 to 17), no overlaps; section and page at 0 | the table, 390 px wide, 40 rows mounted; the Sheet's top at 821 | 2, then cards |
| WebKit cure | the same | the same | the same | 2, then cards |
| Chromium 11.1.1 | the table at 898 px in the 390 px Sheet; the virtualizer, given no viewport, places no rows | no scroll | the table, 898 px | every frame (114) |
| WebKit 11.1.1 | the same | the same | the same | every frame (84) |

**Why the first two frames show the table.** The Sheet lays its content out at the table's own width (898 px) in the frame it mounts, and at 390 px from the next frame. DataTable takes its projection from its root's observer, which glass's `useResizeObserver` hands on in the next animation frame. A scratch diagnostic page read the root's `clientWidth` at mount: 898. The page went when a later chain rebuilt `trees/r3-harness`. A seed that picks the projection from the root's width at mount was tried in two builds and taken out. In the Sheet it reads 898 and picks the table, as the observer does. Its first build also stalled the virtualized cards, which giving the cards' empty state a viewport mended in the second.

**The loop notice.** `diag-ro.mjs` wraps every ResizeObserver on the page and logs its deliveries around each error event, over three runs per engine on the cure. Every run in both engines logs "ResizeObserver loop completed with undelivered notifications." once, as the content narrows from 898 to 390. The observers that delivered in that rendering update, in order (Chromium's first run, ms from load):

```
142.5  DataTable's ruler           13 entries   898 × 0 (the ruler), the header spans
146.8  DataTable's root            1            898 × 655   (glass's useResizeObserver)
147.0  atlas's viewport observer   1            898 × 655
151.2  DataTable's ruler           1            390 × 0
155.3  atlas's viewport observer   1            390 × 655
159.4  atlas's row observer        40           390 × 52    (the table's rows)
160    the notice
```

WebKit's runs show the same order. There, atlas's row observer also delivers 40 rows at 898 × 52 before the narrowing, and 40 and then 16 rows at 390 × 52 in the notice's update. The critic's `sci-sheet` cell caught the notice through the console in WebKit only. The cure has no answer for the first frames yet, and DESIGN §9 puts the two ways out to the owner. The notice is read here, not cured.

## 6. Unit tests and types

From inside each tree, `vitest --maxWorkers=2` over the 24 suites in `tools/harness-r3/unit-suites.txt` (the touched suites and their neighbours):

- **The cure** (`r3-cure`): 24 files and 254 tests pass (`tools/logs-r3/green-unit-touched.log`).
- **The cure's tests on 11.1.1's `src`** (`r3-redtest`): 18 fail and 236 pass (`red-unit-cure-tests.log`). The failures are 13 DataTable tests (the viewport, the caption, the row header, the widths, the card semantics, `fit` and its motion), `dialog-attrs` (the origin), two `dialog-spring` tests (the origin's first frame), `useSpring`'s long frame and `useSpringMount`'s row at the open. The 9 held-close tests pass on 11.1.1: `leave-finished` already behaves as the note relies on.
- **This round's tests** in `DataTable.test.ts` (32 tests): "closes a folding column on a spring, and opens a returning one the same way" and "eases columns to a new declared width, and folds a column from the width it had". In the second, the widths go to 220 px: the staying column's width never decreases on the way (from under 205 px to over 219), and the folding column's never increases, starting at its old width.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure. The test project reports only `FourierField.smoke.test.ts`'s two imports of `@mkbabb/glass-ui/fourier-math`, which the archive cannot resolve because it holds no built package. The patch does not touch that file.

## 7. The patch and its placement

- **`cure.patch`** is +1,902 −252 over 19 files. Against round 2's it adds `tests/components/dialog/dialog-held-close.test.ts`. Its other changes are in `useDataTableFit.ts` (the spring fold and the declared-width ease), `DataTable.vue` (the fold's clip and styles), `data-table/styles.css`, `types.ts` (the `fit` doc), `exitClock.ts` (`readReducedClock`, the reduced clock) and `DataTable.test.ts`. Applied with `git apply` to a fresh `git archive` of release/11.1.1, it makes `src/`, `tests/` and `package.json` identical to `r3-cure`'s. `demo/` differs only by the witness pages, which `build-tree.sh` adds and the patch does not carry. sha256 bc46244a…f91b.
- **Against 11.1.2.** On a fresh archive with the 11.1.2 lane's `design/atlas-rows-1112/cure.patch` applied first (as it stood at 14:12, sha256 9d1cd427…db23a4), every hunk applies except hunk 4 of `src/components/data-table/styles.css`, the context hunk DESIGN §7 names.
- **The patch's added lines** pass the register lint, and its `src` comments carry no ids.

## 8. The runs

Each chain is one `r3-round.sh`, with its servers under `guarded --light --timeout 88` and each step under `guarded`. The guard refused nothing. The kernel-zone warning (ARMED) was a warning only. The times are local, on 2026-11-28.

- **A smoke run** of `r3-probe.mjs` on the cure, 12:32. Its server outlived the run on 5382 and was stopped before chain 1's port check. Its file is not a reading.
- **Chain 1, 12:37 to 13:10.** Built the three trees, ran the Chromium leg on base and cure, and ran `r3` on round 2's cure. The seat then stopped the chain, as planned, because the servers' 88 minutes could not cover the WebKit leg. Its Chromium cure readings are superseded. `r3-chromium-cure2.json` (written 13:10:29) and the Chromium base files are final.
- **Chain 2, 13:11 to 13:18.** Stopped by the seat when the cure changed again (the declared-width ease), before any reading finished.
- **Chain 3, 13:20 to 14:20.** Rebuilt the cure, ran its Chromium leg, then the whole WebKit leg on all three trees. Between steps the seat rebuilt the cure twice: the projection seed went in at 13:38:37 to 13:46:40 and came out at 13:51:40 to 13:54:00. Each rebuild ran while a base probe was running. Every WebKit cure reading came after the second, whose `src` is the final cure's. The builder's and the critic's WebKit files and the WebKit `r3` files on base and on round 2's cure are final. Its Chromium cure readings, on the build before the seed, are superseded by chains 5 and 6.
- **Chain 4, 14:21 to 14:37.** Its builder probe waited 15 minutes for a browser slot and was admitted at 14:36. The seat stopped it mid-run so that the sampler could count frames, and chain 5's run replaced its partial file.
- **Chain 5, 14:37 to 15:19.** Rebuilt the cure with the frame-counting sampler (same `src`). It ran the builder's, the critic's and the `r3` Chromium cure cells, the diagnostic in both engines, and the WebKit `r3` cure cells. Its Chromium `r3` fold cells read no verdict, because of a fault in the judge (a name shadowing its frames, fixed in `r3-probe.mjs`).
- **Chain 6, 15:19 to 15:21.** Ran the Chromium `r3` cure cells again: all held. The servers stopped at 15:21:50.

No server was left listening on 5381 to 5383. The seat's trees were to be deleted once read, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`, but the permission system denied the removals at the end of the round. So they remain under `trees/`, and none is logged as deleted:

- `r3-base`, `r3-cure`, `r3-cure2` and `r3-redtest`, about 20 MB each, with `node_modules` a symlink to the main checkout.
- `r3-harness` and `r3-check` (the apply checks).
- `r3-data` and `r3-logs`, copied into `tools/data-r3/` and `tools/logs-r3/`.
- The round-2 copies `DESIGN-r2.md`, `NOTE-r2.md`, `ROOT-r2.md` and `cure-r2.patch`, each identical to the version at HEAD, and `cure-r3.patch`, identical to `cure.patch`.

Each is regenerable by `r3-round.sh` or already copied. `critic-*` and `sci2-*` are not this seat's.

## 9. Not measured

- atlas's `check:boxes`. atlas is on glass 10.1.2, and its data view never opened in a run here. The boxes this record compares are the witness's.
- Safari, a phone, touch input, and any screen reader. WebKit's own accessibility tree (Playwright exposes its ARIA snapshot only).
- The whole unit suite. Only the 24 touched and neighbouring suites ran, as round 2 found the whole suite fails the same 46 tests on both trees in this sparse environment.
- A cure for the phone route's first frames and for the loop notice (DESIGN §9).
- The GPU lane. Every run used Chromium's headless shell, which paints in software.
