# DataTable and Dialog for atlas: the readings (O-429 GL-5 (a), (b), (d) and GL-10)

Seat: claude-opus-5-5 (asserted from its own system identity), BUILD round 4, 2026-11-28. It answers the SCI critic's round-3 items in `critique-sci.md`: R3-1 (the detented Sheet's rise moves 428 px in one frame), R3-2 (Chromium paints the plate's grow at about 16 fps), R3-3 (the fold animates layout through per-frame custom properties, which P5 forbids) and R3-4 (WebKit can paint a grain switch's raw widths for one frame). It runs round 2's items again on this round's cure: R2-1 (atlas's close), R2-2 (the fold tweens) and R2-3 (every witness in both engines). The design is `DESIGN.md`, whose §8 says how each item was cured; the note is `NOTE-atlas.md`. Round 3's record is kept as `tools/ROOT-r3.md`, with its data in `tools/data-r3/`. This round's data are in `tools/data-r4/` and its logs in `tools/logs-r4/`.

**Builds.** Three trees, each a `git archive` with `node_modules` linked to the main checkout:

- `r4-base` is release/11.1.1 as it is (RED). The branch is at 82d8691c8, and its `src/`, `tests/`, `demo/` and `package.json` are unchanged since f4a6ccaca, the commit DESIGN names.
- `r4-cure` is release/11.1.1 with this round's `cure.patch` (GREEN).
- `r3-cure` is round 3's cure (`tools/cure-r3.patch`), built in round 3 and kept as the control: there the plate's grow carries no `will-change`, the detent engine's clock is unbounded, the projection waits for the root's observer, and a re-declared width waits for the ruler's report. Its build holds round 3's witness pages, so round 4's phone route does not run on it.

The first two were built this round with `tools/harness/build-tree.sh` (the demo's own build, with the witness pages at `/?am=<mode>`). The three are served by `vite preview` on 5401, 5402 and 5403 and driven by `tools/harness-r4/r4-round.sh` through `chains.sh`.

**Engines and lanes.** Playwright's Chromium headless shell 149.0.7827.55 in two lanes, and Playwright's WebKit 26.5, which is not Safari. Every cell records the WebGL renderer.

- *cpu*: the headless shell as it is. Its renderer is "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0)))", so it rasters and composites in software.
- *gpu*: the same shell with `--use-angle=metal --enable-gpu --ignore-gpu-blocklist`. Its renderer is "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max)".
- *WebKit*: its renderer is "Apple GPU".

Desktop contexts at 1440 × 900 and 390 × 844, with mouse, wheel and key input. No phone, no touch, no screen reader. One browser per run and a new context per cell, both closed in `finally`. Every build, server and probe ran under `guarded`, and every WebKit probe under `--exclusive webkit`.

**The witness.** Four probes, each with its page in the demo build. Every frame is read after its rendering update, in a task posted from the rAF callback, with the frame's count (`fc`) and, on this round's pages, `rc`: the main-thread time from the frame's callback to that task, which spans the frame's style, layout and paint.

- The builder's 13 cells: `tools/harness/probe.mjs` and `app/Page.vue`, read with `node tools/harness/readings.mjs`.
- The critic's cells: `tools/harness-sci/sci-probe.mjs` and `SciPage.vue`, read with `node tools/harness-sci/sci-read.mjs`.
- Round 3's cells (atlas's close by each route, the 7-to-6 fold): `tools/harness-r3/r3-probe.mjs` with `tools/harness-r4/R3Page.vue` (round 3's page with `rc`), read with `node tools/harness-r3/r3-read.mjs`.
- Round 4's cells: `tools/harness-r4/r4-probe.mjs` and `R4Page.vue` (their headers list the cells): atlas's phone route with atlas's first open, the grain switch repeated and with the ruler's report a frame late, the fold's frame time, the grow by lane, and the grow under a trace. The fold's judge is `judge-fold.mjs`. Read with `node tools/harness-r4/r4-read.mjs tools/data-r4 tools/data-r3`, which judges every recorded fold again.

## Verdict

- **R3-1 is cured at both roots.** On atlas's phone route, rebuilt with atlas's first open, the Sheet's rise and close stay within one 60 Hz frame of the spring per frame, in Chromium's two lanes and in WebKit: the worst step is 0.997 of its allowance, and across the long frames the Sheet moves 43 to 74 px. On 11.1.1 the heavy rise steps 242 to 344 px in one frame and the close 469 to 580 px. The table paints its cards from the first visible frame in both engines, no frame shows the table, and no "ResizeObserver loop" notice is logged (§5).
- **R3-2: the slow grow was the software lane, not the machine.** On the GPU lane the cure's grow paints every 7.7 to 8.1 ms (about 120 fps), as 11.1.1's bloom and round 3's grow do, with no frame over 34 ms, on the 512 px plate and on atlas's. The 16 fps the critic read is the headless shell's software lane. A trace reads why: Chromium rastered round 3's plate again on every frame of the grow, in both lanes (159 and 525 raster tasks over about 108 frames on the GPU lane), which the GPU absorbs and the software raster does not. Round 3's record put it down to the machine; §1, §2 and the note now say which lane each number comes from. The plate now carries `will-change: transform` while it moves, and Chromium rasters it only as it first paints and at rest (13 and 24 raster tasks). In the software lane that halves the frame on atlas's plate (a median of 23 ms against 50 to 58 for round 3's cure) and does not help the 512 px plate (22 to 24 ms against 16), where the software draw of the moving layer remains. WebKit paints the grow every 15 ms on both cures, as at rest (§2).
- **R3-3 is stated, not cured.** The fold still writes three custom properties per frame and lays the table out on each frame of the motion. DESIGN §3.1 says it does not conform to P5, the viewport carries `data-folding` while a column moves, and §9 puts the exception to the owner with its text and the other delivery's costs. Its cost per frame in WebKit, while a column moves: on glass's 120-row table a median of 1 ms of main-thread time per frame, 14 to 21 ms at the 90th percentile and 29 to 57 ms at most; on atlas's virtualized table 1 to 9 ms, 11 to 18 ms and 25 to 38 ms (six runs, WebKit's clock reading whole milliseconds). At rest the same frames take a median of 0 to 1 ms (§4.2).
- **R3-4 is cured at the root.** A re-declared column holds its width from the flush that re-declares it. Over 24 WebKit switches on the cure (five runs made in a task as the critic made them, two in a frame's callback, two on atlas's layout, three with the ruler's report a frame late), the switch's frame moves no column by more than 0.25 px, and the frame after it at most 0.33 of its allowance. In Chromium it is 0.06 px over 12 switches. Round 3's cure did not show the raw frame in these runs either (0 px in six WebKit phases), because the flash depends on when WebKit delivers the ruler's report. With the report held a frame late in the page, round 3's cure paints the critic's flash in every run in both engines (the columns out 17.6 to 19.8 px for one frame and back), and this round's cure moves nothing in that frame (§4.1).
- **R2-1 still holds.** In atlas's structure the plate unmounts in the close's own flush, on both trees. Held until `leave-finished`, the cure returns to the door on every route in both engines, its last frame within 4.7 % of the way from the button and every step inside the exit clock's bound (at most 0.994), and the Sheet slides to the screen's foot (§3).
- **R2-2 still holds.** Every phase of round 3's fold cells holds on this round's cure in Chromium, and in WebKit all but two, each failed on one reading: the drag's return, whose arrival frame went unread, and one reading of atlas's fold whose table is 3 px wider than its viewport before the column moves, which the same resize timed in round 4's cells shows to be a layout that never painted. At rest every header cell and the first eight rows' cells equal round 3's to the pixel in both engines, and round 3's equal round 2's (§4.3, §4.4).
- **R2-3: every cell ran again in both engines** (§1 to §5).
- **Unit tests.** On the cure, 28 suites and 280 tests pass. The cure's tests on 11.1.1's `src` fail 23. This round's five new tests fail on round 3's cure. `src` type-checks (§6).
- **The patch** is +2,161 −272 over 21 files. It applies to release/11.1.1 and makes the cure tree's `src/`, `tests/` and `package.json` byte for byte. Over the 11.1.2 lane's patch, every hunk applies except the styles.css context hunk DESIGN §7 names (§7).

## 1. The builder's 13 cells

| cell | Chromium 11.1.1 | Chromium cure | WebKit 11.1.1 | WebKit cure |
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

11.1.1's columns are round 3's readings (`tools/data-r3/builder/`): 11.1.1 has not changed, and this round ran the builder's cells on the cure only (Chromium in the CPU lane). `vcards-shrink-390` is the control and reads RED on both trees by design. The readings that do not depend on frame timing are round 3's, number for number, in both engines, except the virtualized cards' total:

- **Sticky, fit, the cards.** As round 3 (`tools/ROOT-r3.md` §1).
- **The virtualized cards.** The total is 33,360 px, against round 3's 32,850, and it is still the scroll range. A 4,000 px wheel lands at 4,000 with five cards mounted (rows 8 to 12), 8 px gaps and no overlaps, as before. The total is the virtualizer's: the sizes of the rows it has measured (its first window, at its 42 px estimate, mounts about 40 cards) and the estimate for the rest. The control, with the list's shrink given back, has a scroll range of 3,912 and stops at 1,632, as before.
- **The Dialog.** The plate's first painted frame is at 0.030 of the way from the button, and every step stays inside its bound in every cell, in both engines: the worst is 0.994 of its bound in each, a step of the exit clock on an ordinary frame (13 to 22 ms). In Chromium's CPU lane the cure's entrance on the 512 px plate took 48 frames in 1,577 ms, 24 of them over 34 ms, and on atlas's plate with the heavy body 46 frames in 2,526 ms. Those are the software lane's frame times (§2). In WebKit the same entrances took 46 frames in 670 ms and 49 in 903 ms, with no frame over 34 ms on the 512 px plate.

## 2. The plate's grow by lane (R3-2), and the Dialog cells

**The grow.** `grow-small` is the builder's 512 × 132 plate grown from a 160 × 40 button (`Page.vue`, `?am=dialog`); `grow-atlas` is atlas's 1,248 × 828 plate held to its exit (`SciPage.vue`, `?am=sci-atlas&hold=1`). Each cell opens the plate, waits for it to stand still for ten frames, and closes it with Escape. "Moving" counts the frames whose rect or opacity changed; the gaps are between a moving frame and the frame before it. Chromium ran each cell twice per lane.

| lane, plate | 11.1.1 | round 3's cure | round 4's cure |
| --- | --- | --- | --- |
| cpu, 512 px | 20 and 17 moving frames over 292 and 267 ms; median gap 7.8 and 8.0 ms | 35 and 36 over 956 and 1,259 ms; 15.6 and 16.3 | 36 and 36 over 921 and 1,018 ms; 21.6 and 23.6 |
| cpu, atlas's plate | 8 and 8 over 349 and 348 ms; 42.9 and 33.0 | 40 and 38 over 1,767 and 1,933 ms; 50.3 and 58.4 | 36 and 33 over 1,461 and 1,763 ms; 23.3 and 22.9 |
| gpu, 512 px | 28 and 30 over 221 and 238 ms; 7.6 and 7.7; none over 34 ms | 55 and 57 over 452 and 452 ms; 8.1 and 7.7; none over 34 | 59 and 55 over 467 and 452 ms; 7.7 and 7.8; none over 34 |
| gpu, atlas's plate | 32 and 31 over 246 and 252 ms; 7.8 and 7.7; none over 34 | 63 and 68 over 504 and 512 ms; 7.9 and 7.7; none over 34 | 62 and 63 over 517 and 518 ms; 8.0 and 8.1; none over 34 |
| WebKit, 512 px | | 33 over 499 ms; 15; none over 34 | 33 over 503 ms; 15; none over 34 |
| WebKit, atlas's plate | | 35 over 533 ms; 15; none over 34 | 35 over 528 ms; 15; none over 34 |

- **On the GPU lane** every tree paints the grow at the display's rate, as at rest (7 to 8 ms), with no frame over 34 ms. Every plate stood still by the probe's first check, 1.0 s after the click. The cure's grow is longer than 11.1.1's bloom (about 0.5 s against 0.25 s) because it travels from the button on the `panel` spring, where 11.1.1 scales in place on `present`.
- **In the CPU lane** both cures pay for each frame of the grow: the main thread is idle (`rc` median 1 ms), and the frames come every 16 to 58 ms. 11.1.1's bloom on the 512 px plate does not (7.8 ms), and on atlas's plate it paints only 8 moving frames in 349 ms. The critic's readings and round 3's slow Dialog frames come from this lane. Round 3's ROOT §1 and §2 and its note put them down to a shared machine; the machine was shared, but the same machine paints the same grow at 120 fps once the shell has its GPU.
- **`will-change: transform`.** The cure's plate carries it on every frame of the grow and drops it at rest (the cells read `transform` while moving and `auto` at rest). In the CPU lane it halves the frame on atlas's plate and costs 6 to 7 ms a frame on the 512 px plate. On the GPU lane and in WebKit the frame is the same with and without it.
- **The trace** (`raster-small` and `raster-atlas`: each grow traced once per lane for 1.6 s, with the raster tasks, the frames drawn and the main thread's paints counted in each 100 ms after the click; the software lane's grow on round 3's cure outlasts the trace):

  | lane, plate | 11.1.1: raster tasks, drawn frames, paints | round 3's cure | round 4's cure |
  | --- | --- | --- | --- |
  | gpu, 512 px | 66 over 0 to 500 ms; 57; 41 | 159, in every 100 ms to 900 ms; 108; 141 | 13: 11 in the first 100 ms, 1 at 300 ms, 1 at 800 ms; 109; 6 |
  | gpu, atlas's plate | 241 over 0 to 500 ms; 58; 39 | 525, in every 100 ms to 900 ms; 108; 137 | 24: 20 in the first 100 ms, 4 at 300 ms; 110; 6 |
  | cpu, 512 px | 125 over 0 to 500 ms; 26; 44 | 168, in every 100 ms to 1.6 s; 56; 89 | 54: 52 in the first 100 ms, 2 at 400 ms; 53; 4 |
  | cpu, atlas's plate | 361 over 0 to 600 ms; 13; 20 | 892, in every 100 ms to 1.6 s; 40; 77 | 119: 95 in the first 100 ms, 24 at 300 ms; 37; 4 |

  So Chromium rastered round 3's plate again on every frame of the grow in both lanes, and painted it on the main thread on almost every frame. On the GPU lane each raster was fast enough to keep 120 fps; in the software lane it was not. With `will-change: transform`, the cure's plate is rastered as it first paints and drawn from that raster through the motion. In the software lane the cure still draws only 2 or 3 frames per 100 ms on both plates: there the remaining cost is the software draw of the moving layer, not its raster.

**The heavy cells.** A body that arrives 100 ms after the click and runs a 90 ms task, then a 120 ms task in the entrance and another in the close, in the CPU lane. On atlas's plate the cure's worst step in the entrance is 0.923 of the bound (77.4 px of centre on a 7 ms frame, the spring at its peak speed), and in the close 0.994. Across the long frames the steps are 72.0 px of centre across 96 ms, 62.9 px across 104 ms and 53.0 px across 88 ms, each inside one 60 Hz frame of the spring. On the 390 plate the worst steps are 0.733 and 0.928. In WebKit the worst steps are 0.955 and 0.994 on atlas's plate and 0.985 and 0.973 on the 390 plate.

**The critic's cells** (`SciPage.vue`), on the cure:

- **atlas-1440**, atlas's structure as it is. Back unmounts the plate with no close frame, in both engines.
- **atlas-hold-1440**, the entry held until `leave-finished`. The cure returns to the door in 17 frames in each engine: its last frame is 160.5 × 40.4 px at opacity 0 in Chromium and 201.1 × 69.8 px at opacity 0.038 in WebKit, over the 160 × 40 button. Its first painted open frame is at 0.03 of the way, 192.9 × 63.8 px.
- **interrupt-1440**, a close during the entrance and an open during the exit, on the 512 px plate. No opacity step exceeds the panel bound in either engine; the largest centre step is 79.7 px across 16 ms in Chromium and 80.4 px across 17 ms in WebKit. On 11.1.1 round 3 read one opacity step over the bound in Chromium (0.158 against 0.1185).

## 3. atlas's close (R2-1)

Round 3's `r3-dialog` page rebuilds atlas's `DataDialog`: the door pushes `?browse=` and hands its element to the view, `entry` is read back on `popstate`, `open` is `entry != null`, and the close goes through `history.back()`. `hold=0` renders from the live entry, as atlas does today. `hold=1` renders from the last view until `leave-finished`, as the note's step 8 asks. `phone=1` is the 390 route, a bottom `SheetContent` at detents [1].

| run | route | the dialog at 1440: frames (moved), first to last moved share of the way, worst step against the exit bound | the Sheet at 390 |
| --- | --- | --- | --- |
| Chromium cure | as it is | gone after the close's flush, 0 frames | gone after the flush, 0 frames |
| | Escape | 20 (18), 0.978 to 0.004; 0.993 | 95 (95), to the foot (top 844) |
| | outside | 17 (16), 0.979 to 0.012; 0.994 | 90 (90), to the foot |
| | button | 18 (15), 0.977 to 0.041; 0.994 | 93 (91), to the foot |
| | Back | 16 (15), 0.975 to 0.047; 0.994 | 97 (97), to the foot |
| WebKit cure | as it is | gone after the close's flush, 0 frames | gone after the flush, 0 frames |
| | Escape | 17 (16), 0.968 to 0.036; 0.994 | 50 (50), to the foot |
| | outside | 17 (16), 0.968 to 0.045; 0.990 | 53 (52), to the foot |
| | button | 20 (16), 0.951 to 0.035; 0.954 | 54 (51), to the foot |
| | Back | 17 (16), 0.956 to 0.031; 0.978 | 52 (52), to the foot |

- **Every close** fires `leave-finished` once, moves monotonically, and leaves `?browse=` cleared from the address, in both engines.
- **11.1.1** is round 3's reading: the held dialog closes in place with steps over the bound (1.27 to 1.35), the held Sheet slides to the foot, and the plain structure unmounts in the flush (`tools/ROOT-r3.md` §3).

## 4. The fold (R2-2, R3-3, R3-4)

The cells are round 3's: a `fit` table in a 480 px host with a 16 rem lead and 19 figure columns, at the 7-to-6 edge (a 1,088 px host), with glass's layout or atlas's (each row its own fixed table, placed by atlas's `useVirtualWindow` over 300 rows, a lead that wraps, the note's widths).

**The judge** (`judge-fold.mjs`). A phase holds when no frame's table is wider than its viewport, a leaving column's last width and an arriving column's first are at most 1.5 px, at least three frames move, and every step between two painted frames is within its allowance: one 60 Hz frame of the `dock` spring (0.137 of its travel) times the painted width of a figure column beside the moving one, per frame spanned, plus 0.5 px. A step where the host's width changed is the host's. In a grain switch, the switch's frame is the first frame that starts after the switch; it must move no column by more than 0.5 px, and the frame after it must be within its allowance. Three corrections to the frames as recorded, made by the judge:

- **Readings of one frame.** A task posted from a frame can run after the next frame, and then reads that frame. Readings with the same frame count are one frame, and a step is judged over the frames it spans.
- **The 2^25 width.** WebKit reports a header cell whose width is 0 as 33,554,432 px wide while the table does not overflow. Such a cell is read as the viewport less the other columns. The probe's own verdicts in the WebKit file of 18:30 (`r4-webkit-cure-base-cure3.json`) did not make this correction and read RED; the reader's verdicts below are the ones this record takes.
- **A second sampler.** In the files of chain 2 and before, a phase's sampler could run on into the next phase beside that phase's own (its last frame callback found sampling turned on again), so the second phase of a cell held two interleaved runs of readings. The judge keeps the run that started with the phase. The probe now waits for its sampler to stop between phases. The same files kept a phase's first 80 readings; where a phase had more, the reader says so.

### 4.1 The grain switch (R3-4)

Every figure column is re-declared from 138 to 150 px (the fold: 7 columns become 6) and back (the return), under the same keys, as a grain switch that changes `figureCh` does. The switch is made in a task between frames, as the critic made it (`grain-task`), in a frame's callback, so that frame paints it (`grain-raf`), or in a task on atlas's layout (`grain-atlas`). `grain-late` makes it in a task with every ResizeObserver report handed to its callback in the next frame's callback, so the ruler's report lands a frame after the switch has painted, which is when the critic saw the raw frame.

| engine, tree, cell | runs | the switch's frame: largest column step | the frame after: share of its allowance | worst step in the phase |
| --- | --- | --- | --- | --- |
| WebKit, cure, task | 5 | 0 px in all 10 phases | 0.325 to 0.327 | 0.888 to 0.892 |
| WebKit, cure, raf | 2 | 0 px in all 4 | 0.325 to 0.327 | 0.889 to 0.892 |
| WebKit, cure, atlas | 2 | 0 (the fold) and 0.25 px (the return) | 0.325 to 0.327 | 0.784 to 0.836 |
| WebKit, round 3's cure, task | 3 | 0 px in all 6 | 0.325 to 0.327 | 0.889 to 0.892 |
| Chromium cpu, cure, task | 2 | 0 and 0.05 px | 0.324 to 0.326 | 0.777 to 0.883 |
| Chromium cpu, cure, raf | 1 | 0 and 0.05 px | 0.324 and 0.326 | 0.753 and 0.896 |
| Chromium cpu, cure, atlas | 1 | 0 and 0.06 px | 0.302 and 0.327 | 0.427 and 0.469 |
| WebKit, cure, late | 3 | 0 px in all 6 | 0 | 0.854 to 0.892 |
| WebKit, round 3's cure, late | 3 | 19.82 px (the fold) and 17.56 px (the return) in all 6, back in the next frame | 0.773 and 0.994 (the step back) | FAILS |
| Chromium cpu, round 3's cure, task | 2 | 0 and 0.05 px | 0.324 to 0.326 | 0.746 to 0.863 |
| Chromium cpu, cure, late | 2 | 0 to 0.05 px | 0 to 0.324 | 0.478 to 0.813 |
| Chromium cpu, round 3's cure, late | 2 | 19.83 px and 17.56 px in all 4, back in the next frame | 0.773 and 0.995 | FAILS |

- **The switch's frame on the cure** moves nothing beyond a quarter pixel in either engine, in every run, whether the switch comes between frames or inside one, and whenever the ruler's report lands. The 0.05 to 0.25 px comes in returns whose column arrives in that frame at 0 px (6 columns become 7).
- **Round 3's cure** read 0 px in the same WebKit cells. The critic's raw frame (the lead out 17.6 px and back) needs the ruler's report to land after the switch's frame, and in these runs WebKit delivered it in that frame's rendering update every time. So the repeated runs alone cannot tell the cures apart. `grain-late` puts the report a frame late on purpose: there, round 3's cure paints the raw new widths in the switch's frame in every run, in both engines: the columns step 19.8 px on the fold and 17.6 px on the return (the critic's 17.56 px lead) and step back in the next frame. This round's cure moves nothing in that frame (0 to 0.05 px), in every run.
- **The unit test** "holds a re-declared column at the width it had until the ruler reports" reads the held widths in the render that applies the new declaration and after a task, before any report. It fails on round 3's cure and passes on this round's (§6).

### 4.2 The fold's frame time (R3-3)

`foldcost` is round 3's `fold-resize` (the host from 1,100 to 1,088 px and back) with each frame's `rc`. `rc` runs from the frame's callback to a task posted from it, so it spans the frame's style, layout and paint; "rest" is the 400 ms before the change.

| engine, layout, phase | moving frames | `rc` while a column moves: median, p90, max (ms) | frame gap while moving: median, max | at rest: `rc` median, max; gap median |
| --- | --- | --- | --- | --- |
| WebKit, glass's, fold (2 runs) | 33, 31 | 1; 14 to 15; 29 | 15; 42 to 43 | 0; 1; 15 |
| WebKit, glass's, back (2 runs) | 31, 31 | 1; 16 to 21; 42 to 57 | 16; 49 to 66 | 0 to 1; 1; 13 to 15 |
| WebKit, atlas's, fold (4 runs) | 33 to 37 | 1 to 9; 11 to 14; 25 to 38 | 15 to 16; 45 to 71 | 0 to 1; 1 to 13; 15 |
| WebKit, atlas's, back (4 runs) | 33 to 38 | 6 to 8; 12 to 18; 27 to 34 | 15 to 18; 39 to 53 | 0 to 1; 2 to 10; 15 to 16 |
| Chromium cpu, glass's, fold and back | 67, 66 | 0.2; 9.4 and 9.8; 23.4 and 42.3 | 7.8 and 7.9; 24.1 and 38.3 | 0.1; 0.2 to 0.3; 7.5 to 7.9 |
| Chromium cpu, atlas's, fold and back | 71, 72 | 0.2 and 3.5; 3.7 and 4.7; 15.2 and 17.0 | 8.4 and 7.8; 16.0 and 18.3 | 0.1; 0.2 to 0.3; 8.1 |

- **In WebKit,** a frame of the fold on glass's 120-row table takes a median of 1 ms of main-thread time, 14 to 21 ms at the 90th percentile and 29 to 57 ms at most, and on atlas's virtualized table a median of 1 to 9 ms, 11 to 18 ms at the 90th percentile and 25 to 38 ms at most, against 0 to 1 ms at rest. The frames still come every 15 to 18 ms at the median, against 15 at rest; the longest gaps while a column moves are 39 to 71 ms.
- **In Chromium (cpu),** the median frame takes 0.2 ms, with a p90 of 9 to 14 ms on glass's table and 3.4 to 4.7 ms on atlas's.
- **The grain switch's phases** cost about the same per frame as a resize's (in WebKit a median of 1 to 2 ms, 16 to 26 ms at the 90th percentile), plus the switch's own render: the cells that make the switch in a frame's callback read a largest `rc` of 102 to 111 ms, the frame that renders every row at the new declaration.
- **The motion's length.** From the first to the last moving frame the fold takes 0.54 to 0.60 s in Chromium and 0.59 to 0.80 s in WebKit (round 3's cells), where the bounded clock runs slower over WebKit's slower frames.

### 4.3 Round 3's cells on round 4's cure

| engine, cell, phase | readings (moving) | moving ms | left at / in at | swap frame's largest step | step nearest its allowance |
| --- | --- | --- | --- | --- | --- |
| Chromium, resize, fold | 97 (67) | 559 | left 0.05, o 0 | | 15.53 (14.2) / 20.49 = 0.758 |
| | resize, back | 96 (70) | 571 | in 0.08, o 0 | | 17.98 (14.8) / 22.08 = 0.814 |
| | grain, fold | 86 (59) | 584 | left 0.05, o 0 | 0 | 16.25 (14.6) / 20.51 = 0.792 |
| | grain, back | 84 (58) | 600 | in 0.05, o 0 | 0.05 | 19.06 (16) / 22.03 = 0.865 |
| | drag, in | 104 (67) | 562 | left 0.03, o 0 | | 7.26 (13.6) / 21.6 = 0.336 |
| | drag, out | 100 (67) | 582 | in 0.03, o 0 | | 8.03 (13.8) / 20.38 = 0.394 |
| | reduced, fold | 76 (12) | 124 | left 0.05, o 0 | | 37.3 (14.1) / 52.63 = 0.709 |
| | reduced, back | 75 (13) | 141 | in 0.08, o 0 | | 25.88 (8.9) / 56.38 = 0.459 |
| | atlas, fold | 101 (71) | 544 | left 0.59, o 0 | | 11.57 (14.2) / 19.85 = 0.583 |
| | atlas, back | 104 (74) | 548 | in 0.61, o 0 | | 15.94 (15.3) / 22.36 = 0.713 |
| | atlas, grain fold | 105 (74) | 545 | left 0.58, o 0 | 0 | 10.67 (9.5) / 20.5 = 0.521 |
| | atlas, grain back | 99 (69) | 542 | in 0.58, o 0 | 0.06 | 15.15 (15.5) / 22.54 = 0.672 |
| WebKit, resize, fold | 47 (33), 4 read late | 756 | left 0, o 0 | | 35.78 (65, 2 frames) / 40.75 = 0.878 |
| | resize, back | 44 (31), 6 read late | 765 | in 0, o 0 | | 40.36 (57, 2 frames) / 43.53 = 0.927 |
| | grain, fold | 47 (33), 4 read late | 803 | left 0, o 0 | 0 | 36.7 (67, 2 frames) / 41.16 = 0.892 |
| | grain, back | 51 (32), 5 read late | 776 | in 0, o 0 | 0 | 19.64 (33) / 22.16 = 0.886 |
| | drag, in | 57 (32), 6 read late | 688 | left 0, o 0 | | 1.44 (49, 2 frames) / 43.59 = 0.033 |
| | drag, out | 59 (33), 4 read late | 682 | in 7.86, o 0.05 (see below) | | 3.6 (26) / 19.92 = 0.181 |
| | reduced, fold | 24 (6), 2 read late | 1,044 | left 0.06, o 0 | | 74.75 (273, 2 frames) / 110.87 = 0.674 |
| | reduced, back | 20 (6), 2 read late | 975 | in 0, o 0 | | 38.52 (135) / 57.16 = 0.674 |
| | atlas, fold | 55 (34), 4 read late; 1 frame over (see below) | 628 | left 0, o 0 | | 33.95 (38, 2 frames) / 40.64 = 0.835 |
| | atlas, back | 54 (34), 5 read late | 626 | in 0, o 0 | | 17.53 (33) / 22.35 = 0.784 |
| | atlas, grain fold | 56 (34), 5 read late | 601 | left 0, o 0 | 0 | 35.93 (41, 2 frames) / 41.09 = 0.874 |
| | atlas, grain back | 48 (35), 3 read late | 589 | in 0, o 0 | 0.25 | 19.61 (21) / 22.14 = 0.886 |

Under reduced motion the change takes 124 to 141 ms in Chromium; WebKit painted its 120 ms clock's frames every 135 to 273 ms in that stretch, so there it took about a second. Every phase holds in Chromium. In WebKit two phases read FAILS by round 3's judge:

- **The drag's return.** The returning column's first reading is at 7.86 px and opacity 0.05. The frame count jumps by two across that 92 ms gap (21 to 23), so the arrival frame went unread, and 7.86 px is the arrival's second frame; Chromium reads 0.03 px at the arrival. The round-3 critic read the same in its run and called it a reading, not a defect.
- **atlas's fold.** One reading, of the host's own frame, has the table 3 px wider than its viewport (1,091 against 1,088) with the column not yet moving; the next frame has it moving and the table inside the viewport. Either WebKit painted that frame before the ruler's report, as the critic saw it do after a grain switch (§4.1), or the reading is of a layout that never painted, taken after the resize landed in a frame that started before it; `r3-probe.mjs` does not record when the resize landed. `foldcost-atlas` makes the same resize and records it: in its four WebKit runs no painted frame overflows. One reading, in the third run of chain 3, is the same as this one (1,091 against 1,088, the column not yet moving), and it is of a frame that started 3 ms before the resize and was read 5 ms after it: a layout that frame never painted. Round 3's WebKit run of this cell had no such frame.

### 4.4 The boxes at rest, and atlas's virtualizer

**The boxes.** After each phase settles, the reader compares every header cell's box and the first eight rows' cells' boxes with round 3's cure, with the folded keys. In every cell and phase, in both engines, the largest difference is 0 px, with the same folded keys and the same viewport, scroll height included. Round 3's boxes equal round 2's (`tools/ROOT-r3.md` §4), so this round's do too: read directly against round 2's files, every box differs by 0 px and only atlas's viewport's scroll height (the virtualizer's total) ends 22 px apart after three of its four phases, as in round 3.

**atlas's check:boxes** could not run (§9), so these boxes are the witness's, on atlas's table layout as the note sets it.

**atlas's virtualizer during the motion.** Painted frames with an overlap or a gap between two of the first rows (a lead that rewraps changes its row's height by a line, 22 px, and the virtualizer places the rows below it a frame later):

| run | fold | back | grain fold | grain back |
| --- | --- | --- | --- | --- |
| Chromium, round 4's cure | 5 (overlap 46.2, gap 22.1) | 5 (22.1, 22.1) | 2 (gap 22.1) | 2 (overlap 22.1) |
| Chromium, round 3's cure | 4 (46.2, 22.1) | 5 (22.1, 22.1) | 2 (gap 22.1) | 2 (overlap 22.1) |
| WebKit, round 3's cure | 3 (46.2, 22.1) | 5 (22.1, 22.1) | 1 (gap 22.1) | 2 (overlap 22.1) |
| WebKit, round 4's cure | 3 (46.2, 22.1) | 3 (22.1, 22.1) | 1 (gap 22.1) | 1 (overlap 22.1) |

The last frame of every phase has none.

## 5. atlas's phone route (R3-1)

`r4-sheet` at 390 × 844 rebuilds atlas's phone route from lv-atlas's `DataDialog.vue` and `SourceDataBrowser.vue`: a door opens `<Dialog>` with a bottom `SheetContent` at detents [1]. Its browser section is atlas's grid (the toolbar, the provenance line, the DataTable, with the note's rows `auto auto minmax(0, 1fr)`). The DataTable is `responsive`, `role="grid"` and `fit`, with atlas's `useVirtualWindow` over 2,000 rows of 12 columns through `viewportRef` and `rowRef`, and the note's step-5 card rules with its 8 px gap. `heavy=1` is atlas's first open: the browser arrives 100 ms after the click (atlas loads it with `defineAsyncComponent`) and its setup runs a 90 ms task (it walks every row), a 120 ms task lands 250 ms into the rise, and another 40 ms into the close.

**The judge.** Every step of the Sheet's top between two painted frames, against one 60 Hz frame of the travel leg's spring (`bloom`, 0.0977 of its travel) times the travel (844 px) plus 0.5 px: 82.94 px per frame spanned. The rise is judged from the screen's foot (top 844) at the last reading before the Sheet appeared. The probe also records the projection on every visible frame and every error event the window hears.

| run | verdict | first visible frame | frames showing the table | rise: worst step (share), largest step | close: worst, largest | at rest; after a 4,000 px wheel |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium cpu, cure | GREEN | top 766, cards | 0 | 0.968 (80.3 px in 16 ms); 80.3 px | 0.994; 82.5 px across 29 ms | cards 390 × 655 at top 169, range 111,440, 6 mounted; `scrollTop` 4,000, 9 mounted (rows 9 to 17), no overlap, the section and the page at 0 |
| Chromium cpu, cure, heavy | GREEN | top 745, the Sheet before its body | 0 | 0.764 (63.4 px across a 120 ms frame); 99.2 px across 3 frames | 0.986; 98.3 px across 2 frames (64 ms) | the same |
| Chromium gpu, cure | GREEN | top 766, cards | 0 | 0.629; 78.0 px across 2 frames | 0.527; 43.7 px in 9 ms | the same |
| Chromium gpu, cure, heavy | GREEN | top 779, the Sheet before its body | 0 | 0.780 (64.7 px across a 116 ms frame); 65.3 px across 2 frames | 0.997; 82.7 px across 119 ms | the same |
| WebKit, cure | GREEN | top 821, cards | 0 | 0.942 (78.1 px in 16 ms); 78.1 px | 0.886; 136.1 px across 2 frames (36 ms) | the same |
| WebKit, cure, heavy | GREEN | top 821, the Sheet before its body | 0 | 0.989 (82.0 px in 17 ms); 82.0 px | 0.922; 141.0 px across 2 frames (35 ms) | the same |
| Chromium cpu, 11.1.1 | RED | top 739, the table (12 heads) | 130 (every visible frame) | 0.632; 104.8 px across 2 frames | 1.491; 123.7 px in 29 ms | the table at 898 px in the 390 px Sheet; the virtualizer, given no viewport, places no rows; no scroll |
| Chromium gpu, 11.1.1 | RED | top 747, the table (12 heads) | 162 (every visible frame) | 0.530; 96.7 px across 3 frames | 0.514 | the same |
| Chromium cpu, 11.1.1, heavy | RED | top 764, the Sheet before its body | 96 | 3.239 (268.6 px in one 96 ms frame) | 5.960 (494.4 px in one 125 ms frame) | the same |
| Chromium gpu, 11.1.1, heavy | RED | top 768, the Sheet before its body | 127 | 2.921 (242.3 px in one 92 ms frame) | 5.650 (468.6 px in one 120 ms frame) | the same |
| WebKit, 11.1.1 | RED | top 821, the table | 84 | 1.011 (83.8 px in 17 ms) | 0.977 | the same |
| WebKit, 11.1.1, heavy | RED | top 821, the Sheet before its body | 65 | 4.144 (343.7 px in one 109 ms frame) | 3.499 (580.4 px across 2 frames, 139 ms) | the same |

- **The cards from the first frame.** Three changes put them there. The DataTable's least inline size is 0, so atlas's grid track no longer widens the root to the table's 898 px min-content; the root reads its own width as it mounts and picks the projection before its first paint; and the cards' viewport exists in every state, so atlas's virtualizer, which waits for its scroller, starts in the cards. On the heavy route the first frames show the Sheet with no body yet (the browser has not arrived), then the cards.
- **The loop notice** that round 3 logged in both engines as the content narrowed is gone: the content never lays out at 898 px. The critic's `sci-sheet` cell reads the same on the cure in both engines: cards on every visible frame, no table frame and no error.
- **The steps.** The detent engine's spring now steps on the bounded clock, so a long frame slows the Sheet instead of letting it skip ahead. On the heavy route the Sheet moves 63.3 and 47.5 px across the rise's 120 and 132 ms frames in Chromium's CPU lane, 64.7 and 42.7 px across 116 and 126 ms on the GPU lane, and 73.9 and 66.5 px across 151 and 167 ms in WebKit; the close moves 80.4 px across 93 ms and 128.9 px across two frames (157 ms). 11.1.1's heavy rise steps 242.3 to 343.7 px in one frame, and its close 468.6 to 580.4 px.
- **The unit test** (`tests/components/sheet/sheet-detent-clock.test.ts`) steps a rise through a 200 ms frame and reads the same value as after one steady frame. It fails on 11.1.1 and on round 3's cure.

## 6. Unit tests and types

From inside each tree, `vitest --maxWorkers=2` over the 28 suites in `tools/harness-r4/unit-suites.txt` (the touched suites and their neighbours, round 3's 24 and the Sheet's detent clock, attributes, position and reach):

- **The cure** (`r4-cure`): 28 files and 280 tests pass (`tools/logs-r4/green-unit-touched.log`, 18:14, on the final `src`).
- **The cure's tests on 11.1.1's `src`** (`red-unit-cure-tests.log`): 23 fail and 257 pass. The failures are 17 DataTable tests (the card semantics, the caption, the row header, the widths, the viewport, the sentinel, the cards' viewport in every state, the projection at mount, the scrolled axes, `fit`, its motion and the hold), `dialog-attrs` (the origin), two `dialog-spring` tests (the origin's first frame), `useSpring`'s long frame, `useSpringMount`'s row at the open, and the detent clock.
- **This round's new tests on round 3's cure** (`red3-unit-new-tests.log`, round 3's `src` with this round's tests): 5 of 36 fail, each a new test: the detent clock, the sentinel in the cards' viewport in every state, the cards' viewport in every state, the projection at mount, and the hold of a re-declared column.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure (`green-typecheck-src.log`).

## 7. The patch and its placement

- **`cure.patch`** is +2,161 −272 over 21 files, sha256 c54d191b…192c. Against round 3's it adds the detent engine's bounded clock (`sheet/detents/use.ts`) and its test, and changes `DataTable.vue` (the projection at mount, the cards' viewport in every state), `data-table/styles.css` (the root's least inline size), `useDataTableFit.ts` (the hold from the flush that re-declares, `data-folding`), `DialogContent.vue` (`will-change` while the plate moves) and `DataTable.test.ts`. Applied with `git apply` to a fresh `git archive` of release/11.1.1, it makes `src/`, `tests/` and `package.json` identical to `r4-cure`'s. `demo/` differs only by the witness pages, which `build-tree.sh` adds and the patch does not carry.
- **Against 11.1.2.** On a fresh archive with the 11.1.2 lane's `design/atlas-rows-1112/cure.patch` applied first (as it stood at 16:32, sha256 b66d6735…357f), every hunk applies except hunk 4 of `src/components/data-table/styles.css`, the context hunk DESIGN §7 names. The 11.1.2 patch's `SheetContent` change is its modal layering and focus handoff, which do not touch the detent engine.
- **The patch's added lines** pass the register lint, and its `src` comments carry no ids.

## 8. The runs

Each chain is one `r4-round.sh`, with its servers under `guarded --light --timeout 88` and each step under `guarded --timeout 40` (WebKit with `--exclusive webkit`). The guard refused nothing. Its kernel-zone warning (ARMED) was a warning only. The times are local, on 2026-11-28.

- **Chain 0, 17:56 to 18:07.** Built 11.1.1 and the cure in one admission (17:56:40 to 18:06:36; the cure's `src` took its last change at 18:06:01, and its bundle carries it). The seat then stopped the chain (rc 143) before its separate cure build and smoke probe, which chain 1's first step replaced.
- **Chain 1, 18:07 to 18:11.** Chromium: the r4 cells on the three trees in the CPU lane, the grow and the heavy phone route on the GPU lane, then the builder's, round 3's and the critic's cells on the cure. Its sheet cells on round 3's cure read nothing by design (no `R4Page` in that build), and its grain cells there failed on a fault in the probe's statistics (fixed); chain 2 ran them again. Its phone-route judge started at the first reading that found the Sheet; chain 2's starts at the screen's foot.
- **Chain 2, 18:12 to 19:18.** The WebKit r4 step waited for the WebKit lock from 18:12 to 18:28 (another session's run held it), then ran. Chromium followed: the phone route on the cure and 11.1.1 in both lanes, judged from the screen's foot (18:30 to 18:46; the CPU step waited 15 minutes for a browser slot), and the grain switch on round 3's cure (18:46 to 18:47). Then WebKit: the builder's cells (18:47 to 18:53), round 3's cells (18:53 to 19:03) and the critic's cells (19:03 to 19:18, 15 minutes of it waiting for the lock).
- **Chain 3, 19:18 to 19:24.** Chromium on both lanes: the grow under a trace on the three trees, then the grain switch with the ruler's report a frame late on both cures. WebKit: the same switch three times on both cures, and the fold's frame time again (glass's layout once, atlas's three times), with every frame kept and the time of each resize recorded. From this chain on, the probe waits for each phase's sampler to stop before the next phase starts.

The files in `tools/data-r4/`, by chain:

- Chain 1: `r4-chromium-cure-base-cure3-cpu.json` (the grain, fold-cost and grow cells; its phone-route cells are superseded by `r4-chromium-cure-base-cpu.json`), `r4-chromium-base-cure3-cure-gpu.json` (the grow on the GPU lane; its phone-route cell is superseded by `r4-chromium-cure-base-gpu.json`), and `builder-`, `r3-` and `sci-chromium-cure.json`.
- Chain 2: `r4-webkit-cure-base-cure3.json`, `r4-chromium-cure-base-cpu.json`, `r4-chromium-cure-base-gpu.json`, `r4-chromium-cure3-cpu.json`, and `builder-`, `r3-` and `sci-webkit-cure.json`.
- Chain 3: `r4-chromium-base-cure3-cure-gpu-r4b.json`, `r4-chromium-base-cure3-cure-cpu-r4b.json` and `r4-webkit-cure-cure3-r4b.json`.

No server was left listening on 5401 to 5403. Each of the seat's trees was deleted once read, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`: round 3's trees and copies at 17:43, `r4-red3` at 17:58, `r4-check` (the apply checks) and `r4-redtest` at 18:15, and `r4-base`, `r4-cure`, `r3-cure`, `r4-harness` and `r4-base-sha.txt` at 19:26, after the last reading. The patch regenerates the cure's `src` and `tests`, and `tools/cure-r3.patch` round 3's. `critic-*` and `sci2-*` are not this seat's.

## 9. Not measured

- **atlas's `check:boxes`.** atlas's `origin/master` (e46ec71, 2026-07-16, glass ^6.0.0) has no `check:boxes` script and no `DataDialog`; its `SourceDataBrowser` predates the data view. Its live lines (lv-atlas at da0528f, `u/n30-atlas` at f59768c) have both, but they pin glass ^10.1.0, so the suite cannot run against the cure until atlas takes 11.x, and the suite's routes (`/`, `/sci`, `/usf`, …) never open `?browse=`. The boxes this record compares are the witness's, on atlas's table layout (§4.4).
- Safari, a phone, touch input, and any screen reader. WebKit's own accessibility tree (Playwright exposes its ARIA snapshot only).
- A GPU-backed full Chrome. The GPU lane is the headless shell with ANGLE on Metal, which the machine law allows; no Chrome for Testing was launched.
- The whole unit suite. Only the 28 touched and neighbouring suites ran, as round 2 found the whole suite fails the same 46 tests on both trees in this sparse environment.
- A cure for R3-3 (DESIGN §9).
