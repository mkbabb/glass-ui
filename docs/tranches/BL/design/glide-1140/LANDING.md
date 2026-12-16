# The Slider glide for a value written from outside, for 11.4.0: the landing

The build seat's round 3, 2026-12-16 from about 08:50 to 10:18 (Opus, `claude-opus-5-5`). The row is R-13 of `owner-95-1215/VEHICLES.md` (section 2.3, lane 5 of section 4), with its section 7 note. Round 2's critic (`critique.md`, round 2) found two blocking items. Both are cured at the root below. Round 1's five items stay cured; their readings are taken again in this round's runs.

## What is delivered

- `rows/01-r-13.patch`: the one row, commit `r13` (`31228a0`) in the lane's tree, its message as its header. 32,554 bytes, sha256 `530b3109f90d…`. Applied to the stack it rebuilds the row's tree exactly (tree `eb7bce9`; `tools/export.sh`, `readings/r6-export.txt`).
- `cure.patch`: `git diff stack r13`, 4 files, +464 −18, 29,740 bytes, sha256 `e9392cfbe1e8…`.
- `CHANGELOG-11.4.0.md`: the lines by what a site sees. `SITES.md`: eight sites read at their refs, six letters. `ROOT.md`: what stays on disk.
- `readings/`: rounds 1 and 2 as they were. Round 3's readings come in two sets. `r5-*` are this round's first form of the row (`cure4` at `48a7856`), whose real-time runs found the fault the final form cures (item 1, below). `r6-*` are the final form, the row. `tools/`: the scripts that took them. Round 3 adds the run chains `runs-r5-*.sh` and `runs-r6-*.sh`, with the seat lock `seat.sh` and the unit runners `units-r5.sh` and `units-r6.sh`. It also adds the table `table5.py` and the glide model `tools/model/` (`run.py` and `jitter.py` run it).

## The stack

The tree is a git archive of v11.3.0 (`f4f316d1d`), `docs/` left out, at `trees/t`. It is its own git root, and `node_modules` is a link to the main checkout's. Commit `cbe5d80` is the archive. Branch `stack` (`61ffb65`) adds the patches below in order (`tools/stack.sh`, `readings/stack-times.txt`). Each file was read again at 09:03, 09:12, 09:30 and 10:08 (`readings/r5-shape-apply.txt`, `r5-shape-apply-2.txt`, `r6-shape-apply.txt`, `r6-shape-apply-2.txt`) and is the one the stack applied.

| Patch | File time | Bytes | sha256 | Applied |
|---|---|---|---|---|
| `BL/design/rows-1140/cure.patch` | Dec 15 18:07:54 | 62,572 | `3e11b78163a6…` | clean |
| `BM/build/bm-3/cure.patch`, less `src/components/carousel/styles.css` | Dec 15 18:22:40 | 224,363 | `92ae03e8ca2a…` | clean |
| `BM/build/bm-5/cure.patch` (its closing patch, `cure4` `be6bbd8`) | Dec 16 00:44:09 | 176,519 | `135b51db605c…` | clean; tag `bm5` |
| `BM/build/bm-6/cure.patch` (its latest) | Dec 16 00:22:16 | 101,531 | `38bb0ca61113…` | clean |

**The corners lane, re-applied on its latest** (`tools/shape.sh cure4 shape4`, `readings/r6-shape-apply.txt`, and again on the last commit at 10:08, `r6-shape-apply-2.txt`). `shape-1140/cure.patch` is still the Dec 16 07:15:18 file, 130,967 bytes, sha256 `2281d97eab7e…`. That lane closed for 11.4.0 at 07:55 on that file (`883cf940e`). `BM/build/bm-6/cure.patch` is still its Dec 16 00:22:16 file, the stack's fourth. Branch `shape4` is the stack with the corners lane (`6279489`, `--check` clean), then this lane's row (`97fc4e5`, `--check` clean, no `--3way`). The row's diff there is the same as on the stack. The corners lane's one slider change is still the readout's corner (`border-radius: var(--radius-mark)`), apart from every rule this lane touches. Every cell below ran on `shape4` as on the row.

**The pages the final cells ran on** were built from `cure4` at `fe4adc5` and `shape4` on it (`readings/r6-build.log`). The row's last commit (`ab864e7`) changed only the comment and one test's title, to say a pause is a gap of more than three intervals, as the code has it. So every reading taken on `fe4adc5` stands for the row; the pace units ran again on it, 17 of 17 (`readings/r6-unit-pace-cure4.txt`). The stack's page is this round's first build (`readings/r5-build.log`); the stack has not changed.

## The critic's items, and what round 3 did

### 1. A frame-paced value landed while a longer glide still ran

**The cure: no value lands.** The critic offered two forms. One routes a frame-paced value through the catch while a longer glide runs. The other drops the landing. This round drops it, and each value from outside now glides. Nothing reads the display's frame any more, so `paced`, `frameMs`, the frame reading in `settlePace` and the 1.5 and 1.9 frame thresholds are gone. So is `catching`, which marked the turn out of a set. Two rules replace them (`paceWrite`, `Slider.vue:1566-1597`):

- **A stream's glide is one and a half times the stream's interval, up to `D`.** The interval (`intervalMs`) is the longest of the stream's recent intervals. A longer interval raises it at once, and a shorter one brings it an eighth of the way down. A gap of more than three intervals, or of `D`, is a pause: that value glides one and a half times its own gap, up to `D`, and the interval is taken afresh from the next. A set clears it too.
- **A longer glide in flight is turned, never cut short.** If the glide in flight has more time left than the write's own glide, the write turns it over the time it has left on an ease-out: `cubic-bezier(0.333, (1+2a)/3, 0.667, (2+a)/3)`, `a = min(1, (left − glide)/glide)`. That is the cubic ease-out when twice the write's glide or more is left, and it evens out to linear as the time left comes down to the write's glide. Otherwise the write glides linearly over its own glide. Either way a glide ends no sooner than the one in flight would have. Round 2 turned only a set's travel, on a quadratic. The turn now applies to any longer glide: a set's travel, a pause's glide, or a slower cadence's glide. The cubic starts at up to three times the turn's mean speed, so the thumb meets a stream that starts from rest sooner. In the model, `resume` reads 1.28 to 1.45 times the stream's frame on the cubic, against 1.37 to 1.78 on the quadratic (rule `B2` in `tools/model/variants.py`; `readings/r5-model.txt`).

**How the interval came to be the longest recent one.** The interval needs two things: it must outlast the gaps of an uneven stream, so no frame holds still, and it must not swing with each gap, so a stepped clock moves evenly. Three forms were read:
- Round 2's, the longer of the last two intervals, turns the stepped clock into a pulse once nothing lands. Its one two-frame gap sets a three-frame glide every fifth frame, and the model reads `quant` at 1.25 steps, swinging between 0.33 and 1.25 (`B2`).
- This round's first form, `cure4` at `48a7856` (the `r5-*` readings), used a running mean of weight 1/4. It was green in every seeking cell in both engines, and on `quant` it read 1.05 steps. On the real clock, though, the uneven drag held one frame in 4 of 44 Chromium runs: a step under 0.05 px, 4 frames in the 5,567 read (`readings/r5-probe-table-chromium.md`). A three-frame gap after a one-frame gap came down to about 2.6 frames' glide, and a frame drawn late used up the rest. Round 2's rule held none in its 20 runs.
- A model of the real clock (`tools/model/jitter.py`) writes the uneven drag on frames 7.5 ms apart with a normal jitter. At an sd of 1.0 ms it puts the running mean at 36 runs of 300 with a hold, near the browser's rate, and the final form at none (`readings/r5-model.txt`). At 1.9 ms it puts them at 231 and 3. The longest recent interval keeps the glide over the longest gap the stream has lately had. Coming down slowly, it keeps the stepped clock even: both engines read `quant` at 1.02 to 1.03 steps. It also lowers `accel` to 1.13 and 1.14 and `dropped` to 1.09 and 1.10, against the mean's 1.24 and 1.27 to 1.28. A gap of more than three intervals counts as a pause, so a stream that stops for a moment is not followed for long on a glide sized by the stop.

The model (`tools/model/`) is a model of the seeking witness and of a jittered clock, not a browser. With the critic's writer it reproduced the critic's readings of round 2's row (`dropped` 3.56, `quant` 3.11, and the trial's `quant` 1.58). With the writer fixed (below), its cadence cells read within 0.03 of both engines.

**What it costs.** A writer on every frame now trails by a frame and a half on a steady clock (25 ms at 60 Hz), where BM-5 and round 2 showed each value on its frame. Each frame steps the stream's own advance (1.01 times it, cell (c)). Section 7 already accepts a frame's lag; this is half a frame more (departures, below). On an uneven clock the interval rides its longer frames, so the trail is a little longer. The model puts it at 1.72 frames on average at an sd of 1.0 ms, against 1.56 for the running mean.

**The cadence cells**, added to the gate in both engines (`tools/witness/glide.mjs`, whose writer is the critic's from `critic-r2/witness/`). Each value is written at a frame time, 0.05 or 0.12 units a ms (1.7 or 4.08 px a 60 Hz frame), at 60 and 120 Hz, with and without Reduce Motion, light and dark:
- `resume`: every frame for 300 ms, quiet for 1.5 `D` (the value held where it stopped), then every frame again.
- `accel`: every other frame for 300 ms, then every frame.
- `dropped`: every frame, with one frame missed.
- `quant`: a clock stepped to whole units whose value changes at five sixths of the display's rate, so its gaps run 1, 1, 1, 1, 2 frames. That is fourier's timeline on a sweep of about 2 s.

The bound on each is the largest one-frame step after the change of cadence: at most one and a half times the stream's own advance in that frame (one and a half steps for `quant`), never moving back. `accel` and `dropped` also hold no frame still. `resume` must also meet the stream within `D`: from then on it is never more than one and a half intervals plus 0.5 px behind. Each cell records the critic's own bound beside it (departures, below).

**The unit cases.** The one the critic asked for is "a frame apart never lands, and turns a longer glide in flight over its time left" (`pace.test.ts`). A set's 200 ms travel runs. Values a frame apart turn it on the cubic over 184 ms and then 168 ms, then on the evening curve `cubic-bezier(0.333, 0.556, 0.667, 0.778)` over 32 ms. Once no longer glide runs, each glides 24 ms linear; none lands. Three more cases cover the rest of the rule. One shows the interval rising at once and coming down an eighth a value. One shows a gap of more than three intervals as a pause whose glide the next value turns. One shows a gap of `D` gliding `D`, which the stream after it turns.

**A fault in the cadence cells' writer, found and fixed.** This round's first Chromium run of the cadence cells (`readings/r5-glide-chromium.json`, 09:06 to 09:08) used a writer that counted the frame between two touching spans as a pause. So `accel`'s second span repeated its first span's last value, and the stack read a hold and a double step at the switch. With the spans joined (`glide.mjs`, the plan writer; the model's `grid` likewise), the cadence cells ran again (`readings/r5-glide-chromium-cadence.json`). Every later run used the fixed writer.

### 2. The outward text promised a moving thumb past the cap, and a set after any pause

Restated in the CHANGELOG, SITES' preamble and every letter it reached:
- The thumb is still moving when the next value comes only for values less than 200 ms apart. Values 200 to 400 ms apart each glide 200 ms, and the thumb rests until the next one. This is in the CHANGELOG's stream bullet, SITES' preamble and the fourier letter (sweeps under 20 s keep moving; 20 to 40 s glide 200 ms and rest; slower than 40 s each step is a set). It is also in the Home Assistant letter and its table row: reports under 200 ms apart keep moving, 200 to 400 ms apart glide and rest, further apart each is a set.
- "Glides as a set" after Play is gone. The CHANGELOG and SITES now say a stream that starts while the thumb is still is met within 200 ms of its first value, whether that value came after 400 ms of quiet or sooner. The keyframes.js letter says so for Play, and for letting go of the bar while the group plays (its transport pauses at the press and resumes at the release). Then the thumb trails the clock by a frame and a half. The `resume` cell reads this: met by 166.67 ms at 60 Hz and by 183.33 ms at 120 Hz after 1.5 `D` of quiet, on the 200 ms glide and its turn.
- Every claim that a fast stream "shows each value on its frame, as now" is restated as the frame-and-a-half trail. That covers keyframes.js, fourier, daraksha and value.js.

### The critic's notes

- **The `2D` quiet and the trail** still wait for the orchestrator's ruling (departures, below).
- **The glide back's sentence.** The text now says the browser reverses a transition at the speed it went, not "in the time it has spent so far".
- **Two style reads a write.** Unchanged: each value from outside reads the running transitions before its render (`travelLeft`) and after it (`startOnWriteFrame`). BM-5's `layout` cell reads no layout from them (below). No cell reads their style cost.
- **A timer writer at 45 to 60 Hz** no longer lands, since nothing lands. The limit round 2 stated is gone.
- **The real-time `display` cell** now bounds the step as well: at most the stream's own advance in a mean frame plus 1 px.
- **`startOnWriteFrame`'s comment** now says the start it writes is the document timeline's current time: the latest frame's time in Chromium, and a time between that frame and the write in WebKit (the critic's reading).

## The gate

**The seeking witness** (`tools/witness/`, built per state by `build.sh`) runs as in round 2. It drives the page's own clock and pauses the slider's transitions, seeking each to every 60 Hz and 120 Hz frame time. It reads the thumb's drawn centre at each, and runs a virtual `requestAnimationFrame` at each frame's time. The slider is 320 px wide, 0 to 100 at step 0.01.
- **(a)** A set from 20 to 80, and from 20 to the end at 100. At least 3 frames between (2 under Reduce Motion), never moving back, never past the target by more than 0.5 px, at rest by `D` plus a frame.
- **(b)** Writers at 10, 20 and 30 Hz, read after `D` plus an interval. No frame holds still, and the largest step is the stream's own advance in a frame plus 1 px at most.
- **(e)** The same streams at 20, 30 and 60 Hz from rest. The thumb meets the stream by `D`, and from then on is never more than one and a half intervals plus 0.5 px behind. No frame up to `D` steps further than a set from rest does on its own curve, to where the stream stands at `D`.
- **(c)** A writer at the display's rate. After `D` plus two frames, the thumb is at most one and a half frames' advance plus 0.5 px behind, and each frame steps the stream's own advance within 0.5 px. Round 2 allowed one double step instead, where it landed. The lag is read.
- **(d)** A slow drag on another slider, a pointer event every other 60 Hz frame at 0.5 px a frame. Once met, no frame holds still, and none moves more than the drag's own advance plus 0.25 px. The same on an uneven cadence, with events 1 to 3 frames apart: no frame holds still.
- **(f)** Presets to 80, then to 40 50 ms later. No frame after the turn moves more than half again the first glide's largest step, and the turn's glide ends no sooner than the first would have. It comes to rest at 40 without passing it. Read also back to 20, the first's start.
- **The cadence cells** `resume`, `accel`, `dropped` and `quant` (above).
- **(g)** BM-5's own cells, from its witness, on the row and `shape4`.
- **(h)** Every cell above in both engines, light and dark, with and without Reduce Motion.

**The seeking witness on the row, green of runs** (Chromium: `readings/r6-glide-chromium.json`, 09:32 to 09:34; WebKit: `readings/r6-glide-webkit.json`, 09:35 to 09:37, after waiting for the WebKit lock from 09:32):

| Cell | Chromium: stack | row | shape4 | WebKit: stack | row | shape4 |
|---|---|---|---|---|---|---|
| (a) set | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 8/8 |
| (b) stream | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 8/8 |
| (e) from rest | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 7/8 |
| (c) display rate | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| (d) linked drag, even and uneven | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 8/8 |
| (f) presets 50 ms apart | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 8/8 |
| `resume` | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| `accel` | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |
| `dropped` | 0/8 | 8/8 | 8/8 | 0/8 | 8/8 | 8/8 |
| `quant` | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 | 8/8 |

Each count is 60 and 120 Hz, light and dark, with and without Reduce Motion.

The stack reads red where VEHICLES says it does: (a), (b) and (d) land and step, (f) lands both presets, and (e) is red because its first value lands in one step. (c) and the cadence cells `resume`, `accel` and `quant` are green on the stack, which lands each value on its frame. `dropped` is red on the stack: it holds a frame at the miss, then steps two frames' advance. Light and dark read the same frames in every form but one, and WebKit reads the same values as Chromium in 215 of its 216 forms. The one is WebKit's (e) on `shape4` at 120 Hz in light, without Reduce Motion, for the 60 Hz stream. There the set's travel ran, but the next three writes (16.7 to 50 ms) started no transition the witness could find, though each wrote its turn's curve on the root. The thumb went straight to the stream, a step of 18.71 px against the set's 2.03. Dark, the same form on the row, and every other WebKit form started a transition at every write, as did all 2,048 writes of the first form's WebKit run (`r5-glide-webkit.json`). I ran the stream cell on the row and `shape4` three more times in WebKit (10:16 to 10:17, `readings/r6-glide-webkit-stream-*.json`): 48 of 48 green, each reading the same values as Chromium, with no write that started no transition. It did not recur, and I have not found its cause. The witness pauses and seeks each transition by script, which a page does not, and the real-time cells (below) hold no such step in WebKit. Both point to the witness rather than the row, but neither proves it.

**The first form, for the record** (`readings/r5-glide-*.json`, 09:06 to 09:23). It ran the same cells on `cure4` at `48a7856` and `shape4` at `c6897b7`, with the same counts in both engines. The two engines read the same values in all 216 forms. Its cadence readings were `accel` 1.24, `dropped` 1.27 to 1.28 and `quant` 1.05, and (d)'s uneven drag stepped 0.6 px at most at 60 Hz. `resume` and the other readings were as below.

**Readings, light, Chromium** (`tools/table5.py`, `readings/r6-glide-table-chromium.md`; `shape4` reads the same as the row in every run, so its rows are left out):

| State | Hz | Reduce | (a) frames between, past px, at rest ms | (b) largest step / own px, holds (10, 20, 30 Hz) | (e) met ms, trail / interval px (20, 30, 60 Hz) | (c) lag frames, step off own px | (d) even: holds, largest / own px; uneven: holds, largest px | (f) turn: jump / first's largest px, ends ms; back: ms |
|---|---|---|---|---|---|---|---|---|
| row | 60 | no | 11, 0, 200 | 1.7/1.7, 0; 1.72/1.7, 0; 1.73/1.7, 0 | 0, 8.03/5.1; 116.67, 5.36/3.4; 166.67, 2.71/1.7 | 1.51, 0.01 | 0, 0.51/0.5; 0, 0.56 | 3.33/21.34, 200; 63.7 |
| row | 60 | yes | 5, 0, 100 | 1.7/1.7, 0 at each | 0, 7.65/5.1; 0, 5.1/3.4; 50, 2.99/1.7 | 1.5, 0.01 | 0, 0.5/0.5; 0, 0.56 | 13.76/54.05, 125; 62.9 |
| row | 120 | no | 23, 0, 200 | 0.85/0.85, 0; 0.86/0.85, 0; 0.86/0.85, 0 | 0, 8.03/5.1; 108.33, 5.36/3.4; 158.33, 2.71/1.7 | 1.51, 0.01 | 0, 0.25/0.25; 0, 0.28 | 1.76/11.2, 200; 63.7 |
| row | 120 | yes | 10, 0, 91.7 | 0.85/0.85, 0 at each | 0, 7.65/5.1; 0, 5.1/3.4; 41.67, 2.99/1.7 | 1.51, 0.01 | 0, 0.25/0.25; 0, 0.28 | 6.88/32.3, 125; 62.9 |

| State | Hz | Reduce | `resume` 0.05; 0.12: largest step / own px (ratio), met ms | `accel` 0.05; 0.12: ratio, holds | `dropped` 0.05; 0.12: ratio, holds | `quant`: largest step / one step px (ratio), holds |
|---|---|---|---|---|---|---|
| stack | 60 | no | 1.7/1.7 (1), —; 4.08/4.08 (1), — | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 6 |
| stack | 120 | no | 0.85/0.85 (1); 2.04/2.04 (1) | 1, 0; 1, 0 | 2, 1; 2, 1 | 2.04/2.04 (1), 10 |
| row | 60 | no | 2.37/1.7 (1.39), 166.67; 5.7/4.08 (1.4), 166.67 | 1.14, 0; 1.13, 0 | 1.1, 0; 1.1, 0 | 2.09/2.04 (1.02), 0 |
| row | 60 | yes | 2.17/1.7 (1.28), 66.67; 5.21/4.08 (1.28), 66.67 | 1.13, 0; 1.13, 0 | 1.1, 0; 1.1, 0 | 2.09/2.04 (1.02), 0 |
| row | 120 | no | 1.23/0.85 (1.45), 183.33; 2.95/2.04 (1.45), 183.33 | 1.13, 0; 1.14, 0 | 1.09, 0; 1.1, 0 | 2.1/2.04 (1.03), 0 |
| row | 120 | yes | 1.2/0.85 (1.41), 75; 2.86/2.04 (1.4), 83.33 | 1.13, 0; 1.14, 0 | 1.09, 0; 1.1, 0 | 2.1/2.04 (1.03), 0 |

The stack under Reduce Motion reads as without it. A 20 Hz stream trails by up to 8.03 px, a little over one and a half intervals (7.65 px), while the turn out of the first value's set eases out. The display-rate writer trails 1.5 frames and steps its own advance to the hundredth of a pixel. `quant` moves on every frame at 1.03 steps at most, where the stack holds one frame in six. Under Reduce Motion the turn in (f) ends at 125 ms, later than the first glide's 100: its glide is one and a half times the 50 ms between the presets.

**The real-time cells** (`tools/witness/probe.ts`, `probe.mjs`) use the real clock and the real frames, with no seeking. Chromium runs on the GPU lane (ANGLE on Metal, renderer recorded per row). Every run is guarded with no CPU cap (`--cpu-cores 0`) and records its frame clock. Each cell is a new context, in one browser a run, closed in a `finally`. The cells are as in round 2, with three changes. `display` now bounds the step. The critic's `resume` and `accel` are added, read on a plan the page writes on its frames: the largest step over that frame's own advance, at most 2.5, since the stack itself reads up to 2.27 on this clock. Each runs at 0.12 units a ms.

**The real-time cells on the row, green of runs** (`readings/r6-probe-table-chromium.md`, `r6-probe-table-webkit.md`):

| Cell | Chromium: stack | row | shape4 | WebKit: stack | row | shape4 |
|---|---|---|---|---|---|---|
| `set` | 0/4 | 4/4 | 2/2 | 0/2 | 2/2 | 2/2 |
| `stream20` | 0/4 | 20/20 | 18/18 | 0/2 | 10/10 | 10/10 |
| `display` | 4/4 | 20/20 | 18/18 | 2/2 | 10/10 | 10/10 |
| `uneven` | 0/4 | 20/20 | 18/18 | 0/2 | 10/10 | 10/10 |
| `resume` | 4/4 | 20/20 | 18/18 | 2/2 | 10/10 | 10/10 |
| `accel` | 3/4 | 20/20 | 18/18 | 2/2 | 10/10 | 10/10 |
| `back` (a reading), `backResize`, `hiddenResize`, `clampResize`, `resize`, `inplace`, `grab`, `keyAfterStream` | — | 16/16 | 16/16 | — | 16/16 | — |
| `valuejs` and `edd`, each site's rule as it stands and with it changed | — | 8/8 | 8/8 | — | 8/8 | — |

Chromium ran every cell in light with and without Reduce Motion, then the stream cells in dark (09:34 to 09:40). It then ran `stream20`, `display`, `uneven`, `resume` and `accel` on the row and `shape4` four more times in light and dark, with and without Reduce Motion (09:40 to 09:45). Its frame clock read a mean frame of 7.34 to 8.20 ms (sd 1.23 to 2.62 ms) on ANGLE's Metal renderer on the Apple M5 Max. WebKit ran the stream cells on the stack, the row and `shape4` in light, with and without Reduce Motion, and the other cells on the row. It then ran the stream cells on the row and `shape4` twice more in light and dark (09:51 to 09:55). Its frame clock read 10.02 to 10.24 ms (sd 1.13 to 2.11 ms) on its Apple GPU renderer. Neither is a display's steady clock. The stack's real-time cells that are not stream cells are round 2's (`r3-probe-*`).
- **The streams.** On the row and `shape4`, no frame held still in any Chromium run. `stream20` read 3,996 frames, its largest step 1.64 px against an own advance of 0.75 to 0.83 px. `display` read 4,038 frames, largest step 1.41 px. `uneven` read 4,833 frames, largest step 0.36 px. In WebKit no frame held still either: `stream20` read 1,551 frames, largest step 1.82 px against an own advance of 1.04 px; `display` 1,567 frames, 1.40 px; `uneven` 1,864 frames, 0.48 px. After the pause WebKit's largest step is 1.32 to 1.63 times the frame's own advance (the stack 1.37 to 1.38), and after the speed-up 1.17 to 1.31 (the stack 1.82 to 2.00).
- **The first form's holds.** On `cure4` at `48a7856`, the uneven drag held one frame in 4 of 44 Chromium runs (`readings/r5-probe-table-chromium.md`), and one `stream20` run on `shape4` stepped 1.78 px against its bound of 1.77. The row reads neither in 38 runs.
- **`resume` and `accel`.** After the pause, the row's largest step is 1.35 to 1.63 times the frame's own advance, against the stack's 1.53 to 1.79. After the speed-up it is 1.14 to 1.23, against the stack's 1.81 to 2.98. The stack's 2.98 is one light run. Its every-other-frame stretch held a frame and then stepped 4.09 px, two frames' advance, on a frame 5.6 ms long. Each `resume` run holds one or two frames as the stream resumes, on the stack as on the row: the frames before the first new value moves the thumb.
- **Sets.** A set glides with no frame past its target: 23 frames between in Chromium, at rest by 187 ms, or 9 frames by 88 ms under Reduce Motion. A key step 40 ms after a stream on every frame stops travels on `D`, not on a pace left behind. The site cells read as in round 2: value.js's channel thumb lands with its rule as it stands, and glides with `translate` added (25 frames between). An in-place write glides (25 frames).

**BM-5's own cells (g)** on the row (`readings/r6-bm5-*.json`, tabulated by `tools/bm5table.py` into `r6-bm5-table-*.md`; the stack's are round 2's `r3-bm5-*`, unchanged since; the first form read the same counts in Chromium, `r5-bm5-*`):

| Run | row | shape4 |
|---|---|---|
| all 34 of BM-5's round-3 cells, Chromium, 1440 and 390, light and dark, Reduce Motion where its row moves (09:45 to 09:51) | 132/132 | 132/132 |
| its round-4 cells (anchor, portout, ends, kept), Chromium (09:55 to 09:58) | 12/12 | 12/12 |
| its key, press and drag cells and the clock's layout cell, WebKit, both widths, light and dark (10:14 to 10:16) | 54/56 | 54/56 |

In WebKit the two reds are BM-5's `swipe` cell at 390 in each theme, which needs a held touch that Playwright gives only over Chromium's protocol; the `tap` cell reads that part instead, green. The stack read the same 54 of 56 in round 2 (`r3-bm5-table-webkit.md`). The `layout` cell writes a value from outside on every frame (`?fx=play`) for a second. On the row and `shape4`, at both widths and in both themes, it reads one layout box and a layout count of 0 over 131 to 136 frames in Chromium, and one layout box over 98 to 99 frames in WebKit, which has no layout count to read. So the glides add no layout.

**Units and types.** The slider's unit files on two workers (`tools/units-r6.sh`): the row 108 of 108 in 17 files, `shape4` 108 of 108 (`readings/r6-unit-slider-cure4.txt`, `-shape4.txt`); the stack 95 of 95 in 16 (round 2's `readings/r2-unit-slider-stack.txt`). The 12 other files that reach the Slider: 213 passed and the same 11 failed on the row and `shape4`, as on the stack (`readings/r6-unit-reach-*.txt`). The failures are `boot-graph` (3), `dev-warnings` (1) and `public-surface` (7). Each needs a built `dist/` or `dist-demo/` the tree does not have. `vue-tsc` over `src/` and `demo/`, then over `tests/` (`tools/typecheck.sh`, `readings/r6-typecheck-cure4.txt`): `src/` and `demo/` are clean. `tests/` has the same 4 errors as the stack, all in files the row does not touch.

**Runs.** Every run was guarded: one browser a run, a context a cell, each closed in a `finally`. WebKit ran under `--exclusive webkit`, and the real-time runs with no CPU cap. The lane's Chromium and WebKit chains ran side by side, and a seat lock (`tools/seat.sh`) kept their browser runs one at a time. No run was refused or stopped by the guard. I stopped one run myself: the first form's WebKit chain, at about 09:28, while its real-time run waited for the WebKit lock, once that form was replaced. Its glide cells had run (`r5-glide-webkit.json`); its real-time and BM-5 cells had not. The WebKit runs waited for the machine-wide lock while other sessions held it: from 09:06 to 09:21 and from 09:32 to 09:35 for the glide cells, from 09:37 to 09:51 for the real-time cells, and from 09:55 to 10:14 for BM-5's cells. The guard printed its kernel-zone warning on every run; it is a warning only.

## What changed, by part

Everything is in `Slider.vue`. The sheet changes only in its comment, and the tests gain one file.

**A write from outside is told from the slider's own value** (`Slider.vue:116-129`), as in round 2. Outside a grab, a model whose values differ from the ones the slider shows (`own`, a copy) is a write from outside and goes to `paceWrite()`. An echo of the slider's own emit is not one, and nor is a re-render of the same value.

**A set or a stream, by time** (`paceWrite`, `:1566-1597`; the block's comment and state from `:1479`). A write's interval is the time since the previous write from outside (`performance.now()`). A travel's length `D` (`setMs`) is read from the sheet: the lane's resolved `transition-duration` while the root is marked for a travel (`readSetMs`). That is 200 ms at the default tempo and 100 ms under Reduce Motion.
- **A set.** After a quiet of `2D` or more, the write calls BM-5's `markTravel()` and travels as a key step does, on the present spring, which comes to rest at the value without passing it. The stream's interval is cleared. The first write a slider ever gets is a set.
- **A stream write.** Sooner, the write glides on `linear` over one and a half times the stream's interval, up to `D`. The interval (`intervalMs`) rises at once to a longer gap, and comes an eighth of the way down to a shorter one. A gap of more than three intervals, or of `D`, is a pause: it glides one and a half times its own gap, up to `D`, and clears the interval. No value lands.
- **The turn.** If the glide in flight has longer left than that, the write turns it over the time it has left, on the ease-out above.
- **Where it is written.** The glide's length and curve go inline on the root with the value (`--slider-step-duration`, `--slider-step-curve` in `hostStyle`, `:1389-1391`). Every part a value moves already reads them.

**Where the pace comes off** (`onTravelEnd`, `:1470-1477`; `settlePace`, `:1543-1550`), as in round 2. Once no `translate` transition of the slider's still runs (`travelLeft`), the pace and the mark come off, at a glide's end or cancel. Otherwise they come off two frames after a write that starts none, unless a later write has come. `settlePace` no longer reads the display's frame.

**Each glide starts at the document timeline's current time** (`startOnWriteFrame`, `:1552-1564`), as in round 2. Only its comment changed (the critic's note, above).

**The hand and the keys** keep BM-5's behaviour, as in round 2. A grab clears the pace (`onGrab`, `:164-171`), so the hand's value lands under the finger. A key step or a press on the track calls `markTravel()`, which clears the pace too. `markTravel` does not check `disabled`, so a set on a disabled slider glides; the key and press paths check it. `onDeactivated` clears the pace.

**The sheet** (`styles.css`): the comment over the travel rules, as in round 2. No rule changes.

**Tests.** `tests/components/ui/slider/pace.test.ts`, 13 cases, in happy-dom with `performance.now`, `requestAnimationFrame`, `getAnimations` and the lane's resolved duration stubbed:
- a set after quiet;
- a write between `D` and `2D` gliding over `D`;
- one and a half times the stream's interval, which rises at once to a longer gap and comes an eighth of the way down to a shorter one;
- a gap of more than three intervals as a pause, whose glide the next value turns;
- values a frame apart never landing, turning a longer glide in flight on the cubic and then the evening curve;
- a gap of `D` gliding `D`, and the stream after it turning that glide;
- Reduce Motion's clock;
- the pace off at a glide's end and at its cancel, and not while a glide runs;
- the pace off two frames after a write that starts no glide, and not while a later write's glide runs;
- an equal value as no write;
- an in-place write;
- each glide starting at the timeline's time;
- a key step and a grab.

Three cases changed from round 2's and one is new: the frame's pace (now: never lands, and turns), the interval (now: the longest recent one), the catch (now: any longer glide), and the pause. The others changed only in the lengths they expect. `travel.test.ts` is as in round 2. `readings/r6-unit-pace-cure4.txt` is the two files alone on the last commit, 17 of 17.

**The bytes** (`tools/bytes.mjs`, BM-5's measure pointed at this tree; `readings/r6-bytes.json`). The sheet is minified by lightningcss, and the component is compiled by Vue's SFC compiler with its template inline and minified by rolldown. Each is gzipped at level 9. The sheet is 3,228 → 3,228 B (+0). The component is 10,053 → 10,642 B (+589 B; round 2's was +666). Nothing runs on every frame. Each write from outside reads the running transitions twice, before its render and after it, and asks for two frames.

## Where it departs from VEHICLES' text, and why

- **A stream trails by one and a half intervals, not one** (round 2's departure, kept). A glide one interval long ends as the next write is due, so on a real clock a late write meets a thumb at rest. The interval is now the longest of the stream's recent intervals, where round 2 used the longer of the last two.
- **A writer on every frame never lands: it trails a frame and a half on a steady clock.** VEHICLES' row says such a clock lands each frame. Section 7 says the form arrives one frame later on BM-5's patch, and cell (c) reads "reaches each value on the next frame". This row reaches each value a frame and a half after it is written, moving the stream's own advance on every frame. Landing is what cut glides short (the critic's item 1). Round 2's rule glided only a value's own interval at a frame's pace, which needed the frame thresholds the critic asked to remove. A glide of one and a half intervals at every pace has no threshold. The cost is half a frame of trail more than section 7's, and a little more on an uneven clock.
- **"No frame moves the thumb further than the glide in flight or the stream itself does."** A thumb that must close a gap has to move faster than the stream for a while. That happens from rest (VEHICLES' own (e) allows up to a set's peak there), and when a stream speeds up, misses a frame, or resumes. The row bounds that excess at one and a half times the stream's frame, and reads 1.02 to 1.45. The critic suggested the stream's own advance (twice it at a missed frame). By that bound the row is red on `resume` (1.28 to 1.45), `accel` (1.13 to 1.14), `dropped` after the miss (1.09 to 1.10) and `quant` (1.02 to 1.03). The stack meets it only because it lands. Any gliding rule that closes its trail exceeds it, unless the trail shrinks so slowly that the thumb lags a slower cadence's distance long after the stream speeds up. Each glide cell records `criticBound` and `withinCriticBound` (own advance plus 1 px): `resume` is within it at 0.05 units a ms and outside it at 0.12, at 60 Hz and 120 Hz without Reduce Motion (5.7 px against 5.08 at 60 Hz).
- **A set needs a quiet of `2D`, not `D`** (round 2's departure, kept). With `D`, a 10 Hz writer under Reduce Motion writes exactly `D` apart and pulses on the set's ease-out. A real clock's jitter near `D` would flip writes between set and stream. The cost: two writes 200 to 400 ms apart glide linearly over 200 ms rather than on the spring. For the orchestrator to rule on.
- **The turn is a cubic ease-out over the time left, for any longer glide in flight.** VEHICLES leaves the turn's curve open. The cubic meets a stream from rest sooner than the quadratic with a lower peak step (above).
- **A write back to the running glide's start returns sooner.** Stated, not cured (round 1's item 5).
- **Cell (e)'s bound is a set over the same span**, as in rounds 1 and 2.

## Limits

- **A clock whose frames come very unevenly.** The row held no frame in 38 Chromium runs of each stream cell, on frames whose sd was up to 2.62 ms. The model of the real clock puts it at 3 runs in 300 with a held frame at an sd of 1.9 ms on a 7.5 ms frame, all on the uneven drag. That is a reading, not a proof: no cell reads a page whose frames run late often.
- **One seeking run in WebKit started no transition for three writes** (above). It did not recur in three more runs, and its cause is not known.
- **`D` is read at a set.** A change of `motion`, Reduce Motion or `--motion-tempo` reaches a stream's cap at the next set. A set itself always travels on the sheet's present clock.
- **A loop's wrap sweeps.** A clock that jumps back (a loop's end) glides across the track over a frame and a half, where the stack lands it in one frame.
- **A value the slider returns to after a declined key step or a release** (`followModel`) lands as in BM-5. It is the slider's own value, not a write from outside.

## Not run

- **Safari, Firefox and devices.** The engines are Chromium and Playwright's WebKit. Safari itself, an iPhone, and a real 60 Hz or 120 Hz display were not run. Headless Chromium's frames here come at about 130 Hz, unsynchronised. Playwright's WebKit is an engine build, not Safari.
- **Some real-time cells on some states.** The cells that are not stream cells (`back`, the resize cells, `inplace`, `valuejs`, `edd`, `grab`, `keyAfterStream`) ran on the row and `shape4` in Chromium and on the row in WebKit. They did not run on the stack this round; its readings are round 2's (`r3-probe-*`).
- **BM-5's whole cell set in WebKit.** WebKit ran its key, press and drag cells and the clock's layout cell. Its other round-3 cells and its round-4 cells ran in Chromium only.
- **The full unit suite, the library build and its gates.** The units run were the slider's own files and the 12 others that reach it.
- **The sites.** They were read at their refs, not run against the row. The real-time `valuejs` and `edd` cells copy each site's rule onto the probe page.

## The orchestrator's ruling at the close (2026-12-16 12:53)

The run (`wf_14241f1c-39a`) ended after three rounds, none clean (5, then 2, then 2). Round 3's critic found round 2's two items cured:
- no value from outside lands;
- the cadence cells are green;
- the text is restated;
- BM-5's cells, the units and the bytes reproduce.

Its two items are small, and both are built at the 11.4.0 landing:

1. **A glide's start is never dated before its write.** In Chromium, with a frame loop running, `startOnWriteFrame` (`Slider.vue:1557-1564`) takes `document.timeline.currentTime`, which a long task leaves behind the clock. The start is clamped to the write's own time, as the critic's two-line trial does. The witness is the critic's heavy cell (150 ms and 50 ms of work, before, after and in the same flush), red on this cure and green on the fix in Chromium, with WebKit read unchanged.
2. **No unguarded `getAnimations`.** `travelRunning` (`Slider.vue:1419-1423`, `:1431-1435`) checks that `root.getAnimations` exists before calling it, which covers BM-5's key step as well as the set. The witness is the critic's site-style test (`critic-r3/consumer/`, happy-dom, no setup file), red on this cure and green on the fix. Glass's own `tests/setup.ts` stub stays, and a unit without the stub is added.

**The lane's departures from VEHICLES, ruled accepted.** Each keeps the owner's law that nothing changes instantly:
- a set after 2D of quiet;
- a stream gliding over 1.5 times its interval, up to D;
- a clock that writes every frame now glides one frame behind rather than landing.

The reply to atlas said "a clock that writes every frame lands each frame, as now". The 11.4.0 letter to atlas corrects that sentence.

**The critic's notes, also taken at the landing:**
- The CHANGELOG's missed-frame line is restated for one missed frame and for more.
- value.js's letter says a typed colour glides linearly over 200 ms, and only a write after 400 ms of quiet rides the spring.
