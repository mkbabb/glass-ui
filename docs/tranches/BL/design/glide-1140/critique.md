# The Slider glide for a value written from outside, for 11.4.0: critique

## Round 1 (critic, claude-opus-5-5, 2026-12-16 05:48 EST)

- **Model.** `claude-opus-5-5`, asserted from this seat's own system identity.
- **Read in full.** LANDING.md, CHANGELOG-11.4.0.md, SITES.md, ROOT.md, `rows/01-r-13.patch`, `cure.patch`, `readings/history.md`, `tools/` (the stack, shape, export, unit and site scripts, the witness page and probe). VEHICLES.md's R-13 row, section 4 and section 7; its critique's rounds 2 and 3; BM-5's LANDING close ruling, its round-4 critique and its SITES. The cured `Slider.vue` and `styles.css` in context.
- **My tree.** `trees/c1`, a `git archive` of v11.3.0 (`f4f316d1d`) without `docs/`, its own git root, `node_modules` a link. The stack applied as the brief orders, at the file times below. `cure.patch` passes `git apply --check` on it; `git am` of the row gives the same tree as `cure.patch` (`aadc3ff`). My stack equals the lane's file for file; the only difference is that my tree committed its `node_modules` link.

  | Patch | File time | Bytes | sha256 |
  |---|---|---|---|
  | `BL/design/rows-1140/cure.patch` | 2026-12-15 18:07:54 | 62,572 | `3e11b78163a6` |
  | `BM/build/bm-3/cure.patch` (less `carousel/styles.css`) | 2026-12-15 18:22:40 | 224,363 | `92ae03e8ca2a` |
  | `BM/build/bm-5/cure.patch` | 2026-12-16 00:44:09 | 176,519 | `135b51db605c` |
  | `BM/build/bm-6/cure.patch` | 2026-12-16 00:22:16 | 101,531 | `38bb0ca61113` |
  | `BL/design/shape-1140/cure.patch` | 2026-12-16 04:40:19 | 128,491 | `28fda79ec0f4` |

- **Runs** (all through `guarded`, one browser a run, a context a cell, each closed in a `finally`; WebKit under `--exclusive webkit`; no run refused). I stopped one of my own WebKit runs while it waited for the lock and queued it again after my Chromium runs.
  - The lane's own witness (`glide.mjs`, copied unchanged into `critic-r1/witness/`, its page built against my tree): Chromium and Playwright WebKit, the stack and the cure, light and dark, 60 and 120 Hz, Reduce Motion on and off. All 80 rows in each engine read exactly as the lane's readings (`critic-r1/readings/glide-*.json`).
  - My real-time page and probe (`critic-r1/witness/probe.ts`, `probe.mjs`): the real clock and real frames, no seeking, writers on timers or on frames, the thumb's drawn centre read on every frame. Chromium and WebKit, the stack and the cure, Reduce Motion on and off, the motion cells in light and dark in Chromium.
  - The slider's 17 unit files on two workers: 102 of 102 on the cure.

**Verdict: does not hold.** The form holds where the brief's seeking witness reads it, in both engines. The blocking items are what that witness cannot see. Two site rules stop the glide that the CHANGELOG and two letters promise. A pace left on the root at rest makes a later resize glide. In real time the thumb holds frames on uneven writers, which the outward text says never happens. Two letters describe behaviour the code does not have.

### Blocking

1. **A site rule that sets `transition` on the thumb or the fill takes the glide away, and the CHANGELOG and two letters say the opposite.**
   - Glass's glide rides `translate` in one list on `.slider-thumb` (`styles.css:371-382`, specificity 0,1,0) and on `.glass-slider:not([data-variant="spectrum"]) .slider-range` (`:344-361`). The `transition` shorthand replaces the whole list. So a site rule that lists other properties and leaves out `translate` makes that part land on every write.
   - **value.js** (`origin/master` `b447e4304`): `ComponentSliders.vue:380-399` sits in an unscoped `<style>` (`:271`). There `.channel-slider .slider-thumb` (0,2,0) sets `transition: transform …, box-shadow …, background-color …, border-color …`. My `valuejs` cell is a set after quiet, with that rule on a spectrum slider. It reads 0 frames between and the thumb lands, on the stack and on the cure, Reduce Motion on and off, in Chromium and WebKit. BM-5's SITES (`:46`, `:57`) already asks value.js to add `translate var(--slider-step-duration) var(--slider-step-curve)` to that list. The glide letter instead says a typed colour "now glides each channel to its place over 200 ms" and that a drag elsewhere is followed "without steps", with no condition. Neither happens at the ref read.
   - **eddiediff** (`sci-report` `u/o95-c-sci` `c2c0f7ef`, `LevelSlider.vue:185-200`): under `prefers-reduced-motion: no-preference`, `:deep(.glass-slider:not([data-held]):not(:active) .slider-thumb)` and `… .slider-range` set `transition: left …, transform …, box-shadow …` and `left …, right …, --liquid-fill-* …`. My `edd` cell is a commit after quiet, as a press on a count makes. On the cure it reads 0 frames between and lands, in both engines. Under Reduce Motion, where the block does not apply, the same write glides (12 frames in Chromium, 9 in WebKit). So these rules do reach the thumb and fill: they are what stops the glide.
   - The CHANGELOG's last bullet says such a rule "no longer reaches anything". The atlas letter says "those rules reach nothing, and glass glides a level set by a press on a count (`:87`) itself. The block can go." All three statements are false.
   - **Cure.** The CHANGELOG line should say: a site rule that sets `transition` on `.slider-thumb` or `.slider-range` replaces glass's list. Without `translate var(--slider-step-duration) var(--slider-step-curve)` in it, the part lands. Add that entry or drop the rule. value.js's letter should make the channels' glide conditional on that entry (BM-5's ask). The atlas letter should say the block must go for the level to glide.

2. **The atlas letter misdescribes eddiediff's key step.** It says that in 11.4.0 "the thumb steps, travels back, and glides forward when the commit lands". My `edd` cell presses ArrowRight on the focused thumb at level 3. The page's preview takes level 4, and the thumb moves 0 px over the next 500 ms on the stack and on the cure, Reduce Motion on and off, in both engines. Reka's value change and `followModel`'s return both run before the frame, so the step never reaches the screen. The thumb moves only when the commit lands 600 ms later, and it lands there while item 1's rules stand. The suggested binding (`[positionOf(edd.preview ?? edd.level)]`) is still the right advice. The sentence before it should read: the thumb stays put on a key step until the commit lands 600 ms later.

3. **The pace is cleared by time, so it stays on the root whenever its glide ends early or never starts; then a resize glides. No unit or witness reaches that code.**
   - `onTravelEnd` (`Slider.vue:1471-1478`) clears `pace` only if `now >= paceUntil`. A glide CSS shortens ends before `paceUntil`. That is a write back to the running glide's own start, which the lane's own `back` reading shows. A glide that never starts fires no event at all: a slider under `display: none`, or a value clamped at an end. Either way `--slider-step-duration` and its curve stay inline at rest until the next write, grab or key.
   - My readings show it in both engines:
     - `backResize`, presets to 80 then back to 20 50 ms later. At rest the root keeps 150.1 to 155 ms on the ease-out turn curve (light and dark), or 51.9 to 64 ms under Reduce Motion (cleared in one Chromium run of four). When the box then narrows by 80 px, the thumb glides 117 to 138 ms behind the track (12 to 16 frames between), or 54 to 80 ms under Reduce Motion.
     - `hiddenResize`, a 20 Hz stream for 300 ms while the box is `display: none`, then shown. The root keeps 48 to 50 ms linear, and the same narrowing glides 54 to 57 ms (5 to 6 frames) in all four forms.
     - The stack, and the cure with no write before the narrowing (`resize`), land at once in every form.
   - That fault is the row's own: with no pace on the root, the track, fill and thumb move together on a resize. With a stale pace, the fill and thumb slide behind the track.
   - LANDING's "Not run" says the pace's clearing and the mark's freshness check "are covered only by the units". No unit dispatches `transitionend` or `transitioncancel` (`pace.test.ts`, `travel.test.ts`; `grep` over `tests/components/ui/slider/`), and the witness never yields a frame. Nothing reads that code.
   - **Cure at the root.** Clear the pace when no `translate` transition is still running, not by time: in `onTravelEnd` (which also runs on `transitioncancel`), and two frames after a write, as `markTravel` already does with `travelRunning`. Add a unit that dispatches the events and a real-time cell like `hiddenResize`.

4. **In real time the thumb holds frames on writers the outward text says glide evenly, and the record reads no real time.**
   - The CHANGELOG says each value "glides over the time since the one before … at an even pace" and that "a clock that writes every frame shows each value one frame after it writes it". Cell (b) grades "no frame holds still". The letters promise that a drag elsewhere is followed "without steps" (value.js) and that reports glide "at an even pace" (Home Assistant). Each of these rests on the seeking witness, whose writes come on an exact clock.
   - On a real clock a glide lasts the interval before it, so a write that comes late meets a thumb at rest. My `stream20` cell writes 20 Hz on `setTimeout` for 1 s. On the cure WebKit holds 13 frames still (12 under Reduce Motion) out of about 75 after D, and the largest step is 1.77 px against the stream's 1.04. Chromium holds none. The lane's own uneven reading of cell (d) holds 11 to 24 frames.
   - My `display` cell writes on every frame. In 2 of 10 Chromium runs on the cure, 30 and 31 of about 100 frames held, each followed by a double step. A third run's step list under Reduce Motion (`displaySteps`) shows the same pattern. The stack held none in 10 runs or in its step lists. WebKit held none. Headless Chromium's frame clock here is unsynchronised (about 134 Hz, give or take 1.5 ms), so this is not a display's pacing. But the claim has no real-time reading at all.
   - **Cure, or rule and restate.** One root form: glide a stream value a little longer than its interval, for example `min(D, 1.25 × since)`, so a late write turns a moving thumb instead of starting a still one. The cost is a trail of about 1.25 intervals. Otherwise the orchestrator rules the holds acceptable, and the CHANGELOG and the letters say the thumb can rest a frame when writes come unevenly. Either way, read a display-rate writer and a timer writer in real time on a steady clock (the GPU lane, `--cpu-cores 0`) in both engines.

5. **"Never ends it sooner" is stated without the exception the lane's own reading shows.** The CHANGELOG says a value written mid-glide "turns the glide … and never ends it sooner", and SITES' preamble says the same. LANDING records that a write back to the running glide's own start is shortened by CSS's reversing rule: the `back` reading glides 63.7 ms where the turn writes 150, ending at 113.7 ms against the first glide's 200 (42 ms under Reduce Motion). Restate both lines with the exception, or cure it. The component can read the running transition's progress and lengthen the written time by CSS's shortening factor.

### Notes (not blocking)

- **The quiet a set needs is `2D`, where VEHICLES' row says `D`.** LANDING gives the reason: a writer `D` apart under Reduce Motion pulsed as a set at each value. The cost lands on writes 200 to 400 ms apart, such as keystrokes in a typed number or two quick preset taps. They now glide linearly over 200 ms, from rest at full speed, not on the spring. The orchestrator should rule on it against the binding row.
- **A write that changes the page's array in place lands.** The watcher compares `next.join()` with `own.value.join()`, and when the page mutates the array it passed, both are the same array. `inplace` lands on the stack and the cure in both engines. No site read does this (each builds a new array), but the CHANGELOG's first line covers it. Keeping the last shown values as a string or a copy cures it.
- **BM-5's own: a press on the track followed at once by a drag keeps the thumb 65 px behind the pointer for the whole drag**, on the stack and the cure alike, Reduce Motion on and off (`trackPressDrag`, Chromium). reka takes the drag's offset from the thumb's drawn box at the first move (`SliderHorizontal.js:49`), and the press's travel has barely started. This predates the lane; it belongs to BM-5's landing. The cure is to finish the running travel before reka reads the box (in `onTravelMove`). Outside writes that glide make a press near a moving thumb more common.
- **The grab holds.** With the press read inside the `pointerdown` event, the thumb stays where it was drawn at the press, and the drag keeps that distance: drift 0.01 px in Chromium and at most 0.4 px in WebKit, after a stream and mid-set. My first grab readings (a steady 1.5 to 10 px) came from Playwright's delay between reading the box and pressing.
- `travel.test.ts` asserts `data-pace` is absent, but the cure never writes that attribute, so the line checks nothing.
- The written length is an unrounded float on the root (`151.15699999737558ms`).
- `setMs` is read only at a set, so a change to `motion`, Reduce Motion or `--motion-tempo` takes effect at the next set.
- The daraksha letter's "the restyles as few as they are now" is a performance claim with no reading behind it.
- Cell (f)'s bound is half again the first glide's largest step, 21.3 px at 60 Hz, so it cannot see a jump under 32 px. Its `turnEnds` check carries the cell.
- The corners lane is in a second round: its LANDING was rewritten at 05:45, and its `cure.patch` is still the 04:40:19 file. Re-apply at its close.

### Read and holding

- **The stacking.** On my tree the cure re-applies on the corners lane's 04:40:19 patch with a clean `--check`, and its diff there is the same byte for byte. BM-6's latest is still the 00:22:16 file the stack applied.
- **The witnesses reproduce.** The lane's witness, built against my tree, reads all 80 rows in Chromium and all 80 in WebKit exactly as the lane's readings: the stack red on (a), (b), (d), (e) and (f) and green on (c), the cure green throughout, light and dark, 60 and 120 Hz, Reduce Motion on and off.
- **Real time agrees where the items above do not apply.** A set after quiet glides with no frame past its target in both engines (26 and 18 frames between, or 12 and 8 under Reduce Motion), and the pace and the mark are gone at rest. In Chromium a 20 Hz writer holds no frame and steps at most 1.11 px. A key step 40 ms after a stream stops travels on D, not on a leftover pace.
- **The writers read as SITES says.** keyframes.js's `TransportScrub.vue:17`, `:46-73`; fourier's `FourierTimeline.vue:98-121`; daraksha's `scrub.ts`; Home Assistant's `rails.ts:174-200`; atlas's `RangeFacet.vue:42-45`, which writes new arrays and commits once per gesture. Home Assistant's `[data-tracking] .slider-range { transition: none }` (`rooms.css:103`) applies only under a hand, where glass already lands.
- **The rest holds.**
  - Units: 102 of 102 on the cure.
  - The register lint is clean on LANDING, SITES, the CHANGELOG and ROOT, and no internal id appears in an added `src` line.
  - The letters are signed "Thanks, Mike".
  - No new prop or public name; `--slider-step-duration` and `--slider-step-curve` are BM-5's.
  - `--spring-present-duration` is the settle time times `--motion-tempo`, so the CHANGELOG's tempo line holds.
  - Only the value's own parts transition `translate`, so `travelLeft` reads glides only.
- **Not re-measured.** The bytes; BM-5's own cells; the type check.

### Disk

Every figure above has been read, so my trees can go. The permission check refused `rm -rf` on them at 05:50, even with literal paths, so they remain, and no line was added to `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are for the owner, or the lane's close, to delete:

| Path | Size | What it is |
|---|---|---|
| `trees/c1` | 32,892 KB | my archive tree: branches `stack`, `cure`, `row`, `c-shape`; tag `bm5` |
| `trees/harness-c1stack` | 664 KB | the witness and probe pages built from `stack` |
| `trees/harness-c1cure` | 668 KB | the same pages built from `cure` |

The Vite cache was never written. What stays in the record is `critic-r1/`: the scripts (`stack.sh`, `shape.sh`, `build.sh`, `site-rules.py`, `vitest.c1.config.mts`, `witness/`) and the readings (`readings/`). `stack.sh` rebuilds the tree from a fresh archive, and `build.sh` rebuilds a page from it.

## Round 2 (critic, claude-opus-5-5, 2026-12-16 08:47 EST)

- **Model.** `claude-opus-5-5`, asserted from this seat's own system identity.
- **Read in full.** LANDING.md, CHANGELOG-11.4.0.md, SITES.md, ROOT.md, `rows/01-r-13.patch`, `cure.patch`, round 1 above; the lane's `tools/witness/` (`glide.mjs`, `harness.ts`, `probe.mjs`, `probe.ts`), `tools/stack.sh`, `tools/bytes.mjs`, `tools/units-r2.sh`; the cured `Slider.vue` and `styles.css` in context. VEHICLES.md's R-13 row, section 4's lane 5 and section 7; its critique's rounds 2 and 3. The sites' writers at their refs: keyframes.js's `TransportScrub.vue`, fourier's `FourierTimeline.vue`, daraksha's `src/shell/scrub.ts`, value.js's `ComponentSliders.vue`, atlas's `RangeFacet.vue`, eddiediff's `LevelSlider.vue`, Home Assistant's `rails.ts`.
- **My tree.** `trees/c2`, a fresh `git archive` of v11.3.0 (`f4f316d1d`) without `docs/`, its own git root, `node_modules` a link (`critic-r2/stack.sh`, `critic-r2/readings/stack.txt`). The stack applies clean in the brief's order at the file times below, and its tree is the lane's (`a8e5241`). `cure.patch` passes `--check` on it, and `git am` of the row gives the same tree as `cure.patch` (`ec47c95`, the lane's `r13`). On the corners lane's latest, its 07:15:18 file (130,967 bytes, `2281d97eab7e`), the cure passes `--check` and `--3way`.

  | Patch | File time | Bytes | sha256 |
  |---|---|---|---|
  | `BL/design/rows-1140/cure.patch` | Dec 15 18:07:54 | 62,572 | `3e11b78163a6` |
  | `BM/build/bm-3/cure.patch` (less `carousel/styles.css`) | Dec 15 18:22:40 | 224,363 | `92ae03e8ca2a` |
  | `BM/build/bm-5/cure.patch` | Dec 16 00:44:09 | 176,519 | `135b51db605c` |
  | `BM/build/bm-6/cure.patch` | Dec 16 00:22:16 | 101,531 | `38bb0ca61113` |
  | `BL/design/shape-1140/cure.patch` | Dec 16 07:15:18 | 130,967 | `2281d97eab7e` |
  | this lane's `cure.patch` / `rows/01-r-13.patch` | Dec 16 07:25:30 | 30,620 / 32,972 | `d31a26e0ceb8` / `fa28f32b5f5f` |

- **Runs** (each through `guarded`, one browser a run, a context a cell, each closed in a `finally`; WebKit under `--exclusive webkit`; the real-time runs with `--cpu-cores 0`, Chromium on the GPU lane; no run refused or stopped by the guard). I stopped my own queued WebKit run twice while it waited for the lock, so that it would not overlap my Chromium runs, and queued it again after them. It then waited from 08:05 to 08:45 while the 11.3.1 landing's batch held the lock, so I kept it to my own cells.
  - The lane's seeking witness, copied into `critic-r2/witness/` and built against my tree for three states: the stack (`c2stack`), the cure (`c2cure`) and the cure on the corners lane's latest (`c2shapecure`). To it I added four cells that change a stream's cadence (`resume`, `accel`, `dropped`, `quant`, below).
  - The lane's real-time page and probe, with two cells added (`resume`, `accel`) and a reading of the document timeline in a timer task (`timeline`).
  - The slider's unit files on two workers, and the byte measure (`critic-r2/witness/bytes.mjs`, the lane's pointed at my tree).

**Verdict: does not hold.** Round 1's five items are cured or restated, and each reproduces. The new frame-pace rule brings a fault of its own. A stream that reaches a frame's pace while a longer glide is still running lands on its second paced value. That cuts the glide short, and the thumb jumps three to four times the stream's own frame. That happens when a frame-rate stream resumes after a short pause, speeds up to every frame, or misses one frame. It also happens at every fifth frame of a stepped clock at five sixths of the display's rate. In the seeking witness the stack never steps more than the stream's own frame in those windows. No cell of the lane's changes cadence inside a stream, so nothing read it. The outward text also promises a still-moving thumb for gaps the 200 ms cap cannot cover.

### Blocking

1. **A frame-paced value lands while a longer glide still runs, so the glide is cut short and the thumb jumps.**
   - `paceWrite` (`Slider.vue`, the stream branch): `else if (framePaced) ms = paced ? 0 : Math.max(left, since)`. The first value at a frame's pace keeps the glide in flight (`max(left, since)`). The second lands (`0`) whatever `left` is. A glide that a slower cadence started (1.5 intervals long, or 200 ms after a pause) still has time to run then, and landing ends it on that frame. The row binds the opposite: a value arriving mid-glide "never cuts it short", and "no frame moves the thumb further than the glide in flight or the stream itself does".
   - **The seeking witness** (`critic-r2/readings/glide-critic-*.json`, `glide-quant-chromium.json`) at 60 and 120 Hz, with and without Reduce Motion, at two stream speeds; light and dark in Chromium, light in WebKit and dark for `resume`. Each cell reads the largest one-frame step after the change of cadence, against the stream's own advance in a frame:
     - `resume`: a writer on every frame for 300 ms, quiet for 1.5 D (the value held where it stopped), then every frame again. The stack steps 1.00 times the stream's frame. The cure steps 2.83 to 3.88 times it, up to 15.33 px. At 60 Hz the resumed stream's first three frames move 0, 0.14 and 0.27 px on 200 ms glides, and the fourth jumps 6.39 px where the stream moves 1.7.
     - `accel`: every other frame for 300 ms, then every frame. The stack steps 1.00 (and 2.00 in its every-other-frame stretch); the cure 3.00 to 3.55, up to 14.5 px.
     - `dropped`: every frame with one frame missed. The stack steps two of the stream's frames at the miss and one after it. The cure steps 3.55 to 3.56 on the third frame after the miss's next value, up to 14.51 px.
     - `quant`: a clock stepped to whole units, its value changing at five sixths of the display's rate, so its gaps run 1, 1, 1, 1, 2 frames: fourier's timeline on a sweep of about two seconds. The stack moves one step a frame and holds 6 of 40 frames (60 Hz). The cure holds 12 of 40, creeps 0.68 and 1.13 px, then jumps 6.35 px (3.11 steps) on every fifth frame, 7 times in 40 frames; at 120 Hz 12 times in 83.
     - Chromium: the stack green in all 32 of its rows, the cure red in all 32 and `c2shapecure` in all 24 (`quant` ran on the stack and the cure). WebKit reads the same values to the hundredth: the stack green in all 20 of its rows, the cure red in all 20 and `c2shapecure` in all 16.
   - **Real time.** Chromium on the GPU lane (`probe-critic-chromium*.json`, frames 7.4 to 7.7 ms apart): after `resume` the worst step is 3.45 to 5.13 times the stream's frame on the cure (6.42 to 7.74 px) against 1.58 to 2.12 on the stack; after `accel` 2.63 to 3.11 against 1.87 to 2.18. Under Reduce Motion `accel` read 2.02 and 2.14 on the cure. WebKit (frames 10.0 to 10.2 ms apart): after `resume` 4.00 and 3.41 times on the cure (8.82 and 8.35 px) against 1.20 and 1.23 on the stack; after `accel` 2.32 and 2.69 against 2.10 and 1.58.
   - **Where it reaches the sites** (read from each writer at its ref against the cells; no site was run):
     - keyframes.js's transport pauses the group at a press and resumes it at the release (`TransportScrub.vue`, `useDragScrub`). A tap or a scrub under 400 ms while playing resumes into this jump, and so does Play within 400 ms of a paused move.
     - fourier's quantised timeline lands a value only after three one-frame gaps in a row, so only when its value changes 48 to 60 times a second on a 60 Hz display: a sweep of about 1.7 to 2.1 s (0.8 to 1.0 s at 120 Hz). There it jumps every few frames, as `quant` reads at 2 s. Its letter says such a sweep "shows each value on its frame, as now".
     - daraksha's `useScrubbed` writes every few frames on a slow page move and every frame on a fast one, so a move that speeds up jumps. Its letter says a fast move "shows each value on its frame, as now".
     - value.js's channels fed by a colour drag jump each time the drag pauses briefly and moves on.
   - **The text it falsifies.** The CHANGELOG's mid-glide bullet ("the glide ends no sooner than it would have"), its clock bullet, SITES' preamble, and the keyframes.js, fourier, daraksha and value.js letters.
   - **Why nothing read it.** Cell (c) starts from rest, where the catch hands over with no glide left. Cell (d)'s uneven cadence never has two one-frame gaps in a row, so the pace never lands there. The real-time `display` cell grades holds, not steps. The unit case for the frame's pace runs with no glide in flight.
   - **Cure at the root.** A value may land only when no glide longer than its own interval is in flight. Two forms:
     - route a frame-paced value whose glide in flight has more than its interval left through the catch (the eased turn over the time left, as from a set), and land from the first value after it ends;
     - or drop the landing and let a display-rate stream glide one and a half frames, as section 7 already accepts a frame's lag. That also removes `paced`, `frameMs`, the frame reading in `settlePace` and the 1.5 and 1.9 frame thresholds.
   - **A trial of the first form** (`critic-r2/readings/trial.diff`, two lines on my tree's branch `trial`: a frame-paced value with a longer glide in flight sets `catching`), Chromium seeking, light, 60 and 120 Hz, with and without Reduce Motion (`glide-trial-chromium.json`). Every lane cell stays green: (a), (b) and (e), (c), (d) and (f), 20 of 20. `resume`, `accel` and `dropped` come down to 2.00 to 3.00 times the stream's frame: the one double step at the catch's handover, which cell (c) already admits from rest. `quant` comes down to 1.58 and 1.59 steps, with the stack's holds (6 of 40 at 60 Hz). It is a pointer, not the cure: the handover's double step and the stepped clock want the lane's own reading.
   - Add `resume`, `accel`, `dropped` and `quant` to the gate in both engines, with a one-frame step bound of the stream's own advance (twice it at a missed frame), and a unit case with a glide in flight at the second paced value.

2. **The outward text promises a moving thumb for gaps the 200 ms cap cannot cover, and a set after any pause.**
   - Every stream glide stops at 200 ms, so for values 200 to 400 ms apart the thumb rests for the gap less 200 ms before the next value. The CHANGELOG's stream bullet ("so the thumb is still moving when the next value comes, even one that comes a little late or after a longer gap") covers "values written less than 400 ms apart". So does SITES' preamble. The Home Assistant letter says reports "less than 400 ms apart … so the rail keeps moving between reports". The fourier letter's general sentence says the thumb "is still moving when the next step comes" (a sweep of 20 to 40 s writes 200 to 400 ms apart). Each should say it holds for values less than 200 ms apart.
   - The CHANGELOG's clock bullet says "the first write after a pause (a play press) glides as a set". The keyframes.js letter says "The first value after Play comes after a pause, so it glides as a set". That holds only after 400 ms of quiet. Play within 400 ms of the last write, or the release of the transport's own press while the group plays, is a stream write. Say so, or make the release a set.

### Notes (not blocking)

- **Two departures still wait for the orchestrator's ruling**: the quiet of `2D` where the row says `D`, and the trail of one and a half intervals where it says one. With the row's `D`, item 1's `resume` would read a set and a catch for pauses between 200 and 400 ms, but not for shorter ones.
- **The glide back's sentence.** "The thumb returns in the time it has spent so far" is close but not exact: CSS shortens by the eased progress, not the time. The seeking `back` reads a 63.7 ms return after 50 ms out; real time 51 to 64 ms after 45 to 49.
- **Two style reads a write.** Each value from outside calls `getAnimations({ subtree: true })` twice (before its render and after it), and each brings the style up to date. On value.js's four channels under a colour drag that is eight calls a frame. BM-5's layout cell reads no layout, but no cell reads the style cost.
- **A timer writer at 45 to 60 Hz** lands on a 60 Hz display and holds the frames it misses. LANDING states this as a limit.
- **The real-time `display` cell** grades holds only; it should also bound the step, as (b) does.

### Read and holding

- **Round 1's items.**
  - Item 1 (site rules): the CHANGELOG's last bullet, the sheet's comment, the value.js and atlas letters now say what a site's `transition` list needs. The spectrum thumb animates no `transform` on the stack, as the value.js letter says.
  - Item 2 (eddiediff's key step): the letter is right. A drag commits at release (`LevelSlider.vue`'s `@value-commit`), so no drag snaps back.
  - Item 3 (the pace by time): `backResize`, `hiddenResize` and `clampResize` green, 2 of 2 each on the cure and on `c2shapecure` in Chromium. I did not re-run them in WebKit; the lane's `r4` WebKit readings show them green.
  - Item 4 (real-time holds): `stream20`, `display` and `uneven` hold no frame in Chromium on the cure and `c2shapecure` (largest steps 0.99 to 1.23 px on a frame of about 7.5 ms). I did not re-run them in WebKit; the lane's `r4` readings hold none there.
  - Item 5 (the glide back): restated in the CHANGELOG, SITES and the comment (above, a note on its wording).
- **The lane's own cells reproduce.** Its real-time cells (`set`, `stream20`, `display`, `uneven`, `backResize`, `hiddenResize`, `clampResize`, `inplace`, `grab`, `keyAfterStream`): 40 of 40 green in Chromium on the cure and `c2shapecure`, light, with and without Reduce Motion. Its seeking cells (a) to (f) I ran only on my trial branch, two lines from the cure: 20 of 20 green in Chromium.
- **The start-time change reads as consistent.** In a timer task between frames, Chromium's `document.timeline.currentTime` equals the last frame's time (0 ms difference in all 320 reads, 0 to 12.8 ms behind the clock). WebKit's lies 0 to 12 ms after the last frame and never after the clock (160 reads, 1 ms precision). So in WebKit the time `startOnWriteFrame` writes is the timeline's current time, not "the latest frame's time" its comment names; the lane's real-time WebKit readings hold no frame with it.
- **Units and bytes.** The slider's unit files: 107 of 107 in 17 files on the cure and on `c2shapecure`, 95 of 95 in 16 on the stack (`critic-r2/readings/unit-slider-*.txt`). The component is 10,053 → 10,719 B gzipped (+666), the sheet 3,228 → 3,228 (+0); on the corners lane the sheet is 3,227 (its own change).
- **No new public name.** No prop, emit or export is added; `--slider-step-duration` and `--slider-step-curve` are BM-5's, now also written inline on the root.
- **The sites' refs** are those SITES names, and each writer reads as it says, apart from item 1's cadence changes.
- **The register lint** is clean on this round and on the lane's LANDING, CHANGELOG and SITES. No internal id appears in an added `src` line.
- **Not re-run.** BM-5's own cells; the type check; the 12 files that reach the Slider; the lane's seeking cells on the cure itself; the lane's real-time cells in WebKit.

### Disk

Every figure above has been read, so my trees can go. I deleted the trial's page at 08:22:41 and logged it in `~/.dev-logs/disk-reclaim/DELETED.tsv` (`trees/harness-c2trial`, 672 KB). At 08:46 the permission check refused `rm -rf` on the rest, by a variable path and by a literal one, so they remain, with no further line in the log. They are for the owner, or the lane's close, to delete:

| Path | Size | What it is |
|---|---|---|
| `trees/c2` | 32,976 KB | my archive tree, its own git root: branches `stack`, `cure`, `row`, `shape`, `shapecure`, `trial`; tag `bm5`; its Vite cache inside (`.vite-cache`, excluded) |
| `trees/harness-c2stack` | 664 KB | the witness and probe pages built from `stack` |
| `trees/harness-c2cure` | 672 KB | the same from `cure` |
| `trees/harness-c2shapecure` | 672 KB | the same from `shapecure` |

What stays in the record is `critic-r2/` (1.0 MB): the scripts (`stack.sh`, `units.sh`, `vitest.c2.config.mts`, `witness/` with `build.sh`, `bytes.mjs`, the run chains and the witness files with this round's cells) and the readings (`readings/`, the trial's `trial.diff` among them). `stack.sh` rebuilds the tree from a fresh archive, and `witness/build.sh` rebuilds a page from it.

## Round 3 (critic, claude-opus-5-5, 2026-12-16 12:52 EST)

- **Model.** `claude-opus-5-5`, asserted from this seat's own system identity.
- **Two copies of this seat.** The first copy ran from 10:19 to 10:47. It built `trees/c3` and its pages, and took the readings in `critic-r3/readings/` that have no `b-` prefix. It stopped before writing anything. This copy started at 12:28. It re-read the record, reused the tree and pages, took the central reading again in both engines and added the cells below. Readings prefixed `b-` are this copy's. The first copy's readings are cited as its own.
- **Read in full.** LANDING.md, CHANGELOG-11.4.0.md, SITES.md, ROOT.md, `rows/01-r-13.patch`, `cure.patch`, rounds 1 and 2 above. Also VEHICLES.md's R-13 row, section 4 and section 7, and its critique's lines on R-13. The cured `Slider.vue` (`:100-209`, `:1370-1610`) and the sheet's travel rules (`styles.css:286-390`, `:920-980`, `:1015-1045`). The sites' writers: keyframes.js's `TransportScrub.vue` and `useDemoTicker.ts` and its demo tests' jsdom setup (`origin/master` `fae4b7c4`); atlas's `RangeFacet.vue` (`u/o95-c-atlas` `5c17640`); the atlas repository's `vitest.config.ts` and its range-filter spec (`u/o95-c-sci` `702c8c8b`).
- **My tree.** `trees/c3`, a `git archive` of v11.3.0 (`f4f316d1d`) without `docs/`, its own git root, `node_modules` a link (`critic-r3/stack.sh`, `critic-r3/readings/stack.txt`). The stack's tree is the lane's (`a8e5241`). `cure.patch` passes `--check` on it, and both it and `git am` of the row give the lane's `r13` tree (`eb7bce9`). On the corners lane's latest it passes `--check` and `--3way`, which gives the tree of my branch `shapecure` (`8b85f5c`). I applied both again at 12:46 into a scratch index, with the same result. The patches' file times, read at 12:31, are the ones the stack and LANDING name:

  | Patch | File time | Bytes | sha256 |
  |---|---|---|---|
  | `BL/design/rows-1140/cure.patch` | Dec 15 18:07:54 | 62,572 | `3e11b78163a6` |
  | `BM/build/bm-3/cure.patch` (less `carousel/styles.css`) | Dec 15 18:22:40 | 224,363 | `92ae03e8ca2a` |
  | `BM/build/bm-5/cure.patch` | Dec 16 00:44:09 | 176,519 | `135b51db605c` |
  | `BM/build/bm-6/cure.patch` | Dec 16 00:22:16 | 101,531 | `38bb0ca61113` |
  | `BL/design/shape-1140/cure.patch` | Dec 16 07:15:18 | 130,967 | `2281d97eab7e` |
  | this lane's `cure.patch` / `rows/01-r-13.patch` | Dec 16 10:08:06 | 29,740 / 32,554 | `e9392cfbe1e8` / `530b3109f90d` |

  No other 11.4.0 lane's patch touches the slider: the hint-strip lane's 08:34:10 patch and the latch lane's 08:08:33 patch name no slider file. release/11.3.1 changes none either.
- **Runs.** Each run went through `guarded`, with one browser a run and a new context a cell, each closed in a `finally`. WebKit ran under `--exclusive webkit`, and the real-time runs ran with `--cpu-cores 0`. A seat lock (`critic-r3/witness/seat.sh`) kept my Chromium and WebKit runs from overlapping. No run was refused or stopped by the guard.
  - The page and probe (`critic-r3/witness/`) are the lane's, with the first copy's cells and one form added (below). I rebuilt them at 12:34 from `stack`, `cure` and `trial` (`b-build.log`).
  - Chromium heavy cell: 12:35 to 12:38.
  - WebKit heavy cell: 12:38 to 12:40. It first waited for the lock and then for the seat.
  - WebKit seeking runs, 12:50 to 12:51, after waiting for the lock from 12:41: the `miss` cell on the stack and the cure (light), and the stream cells (b) and (e) on the cure and the corners lane's latest (light and dark).
  - The site-style unit test (`critic-r3/consumer/`), through `guarded --light`, at 12:39.

**Verdict: does not hold.** Round 2's two items are cured as LANDING says. No value lands now, the cadence cells are green, and the text no longer promises a moving thumb past 200 ms or a set after any pause. The first copy's readings and mine reproduce the lane's cells. Two new items block:
- In Chromium, a value written during or after a long task loses most of its glide while the page asks for frames. `startOnWriteFrame` dates the glide's start back to the last frame drawn before the task.
- A set now runs BM-5's frame check, which calls `getAnimations` with no guard. So a site's unit test that writes a slider's value throws an unhandled error: read in happy-dom, and by the code in jsdom. Glass's own setup stubs that call, so its suite cannot see the error.

### Blocking

1. **In Chromium, a value written in or after a long task starts its glide as if the task's time had already run.**
   - `startOnWriteFrame` (`Slider.vue:1557-1564`) sets each new glide's start to `document.timeline.currentTime`. While the page asks for frames (a playing clock, a viz's loop, any `requestAnimationFrame` driver), Chromium's timeline holds the last frame's time until the next frame. A long task therefore leaves it behind the clock: 151 to 160 ms after 150 ms of work, and 51 to 61 ms after 50 ms (`timelineBehindClockMs`). The glide starts that far in the past.
   - **The cell** is `heavy` (`probe.ts` `heavyRun`, `probe.mjs`), from the first copy. A set from 20 to 80 after quiet, with a frame loop running, in three forms:
     - `after`: the write, then 150 ms of work in the same task (a click handler that writes, then works);
     - `before`: 150 ms of work, then the write;
     - `render`: the write, plus a sibling whose render takes 150 ms in the same flush (a dashboard's reset).

     It reads the first frame drawn after the write's flush as a share of the travel, and the frames between. It passes under half the travel on that frame, with 3 frames between (2 under Reduce Motion), as cell (a) asks of a set.
   - **Chromium, 150 ms** (`b-heavy150-chromium.json`), light and dark, with and without Reduce Motion:
     - The cure's first frame stands at 0.93 to 0.95 of the travel in all three forms, with 5 or 6 frames between. Under Reduce Motion it stands at 1.00 with none between, so the value lands.
     - The stack lands (1.00) in every form.
     - With no task, the cure reads 0.02 to 0.03 (0.26 to 0.27 under Reduce Motion).
     - The first copy's run (`probe-heavy-chromium.json`) reads 0.93 to 0.97, and 1.00 under Reduce Motion, with the corners lane's latest included.
   - **Chromium, 50 ms**, light (`b-heavy50-chromium.json`): the cure stands at 0.41 to 0.51, and at 0.89 under Reduce Motion.
   - **WebKit** (`b-heavy150-webkit.json`, `b-heavy50-webkit.json`): the timeline's time is the clock's in every form (0 ms behind). The cure glides from 0.00 to 0.02 of the travel, or 0.04 to 0.08 under Reduce Motion, at 150 ms and at 50 ms. The fault is Chromium's alone.
   - **A page that asks for no frame before the write** (my `idleBefore` and `idleRender` forms: the frame loop starts after the flush) keeps Chromium's timeline within 17 ms of the clock. The cure's first frame then stands at 0.02 to 0.17 (0.29 to 0.59 under Reduce Motion), as the trial's does (0.02 to 0.17; 0.25 to 0.59). The fault needs a frame loop running when the write comes.
   - **Streams too.** The first copy's `stall` cell (`probe-stall-chromium.json`) runs a 20 Hz timer stream whose value at 500 ms comes after 100 ms of work. On the cure, the first frame after the stall steps 8.94 px, or 16.74 px under Reduce Motion: the stream's whole advance over the frozen time, in one frame. With the trial below it steps 1.45 and 4.62 px.
   - **Where it reaches.** A set during a long task is the brief's own first case. A reset or a restored link in atlas re-syncs `RangeFacet` (`:42-45`) in the flush that re-renders the dashboards behind it, which is the `render` form. In Home Assistant a report reaches the rail in the state update that renders the house's tiles, whose cost was not read. Whether a frame loop runs at those moments on each page was not read either. Every page that plays something runs one: keyframes.js's ticker, fourier's clock. The CHANGELOG says a set "travels 200 ms on the present spring, as a key step does". A key step after the same task is not dated back, and it glides from its start.
   - **Why the gate missed it.** Every real-time cell writes on an idle main thread. The seeking witness sets each start itself.
   - **Cure at the root.** Never date a glide's start back more than a frame. My trial (`critic-r3/readings/trial.diff`, branch `trial` in `trees/c3`) is two lines: `const start = Math.max(at, performance.now() - 1000 / 60)`. Its readings:
     - after 150 ms: 0.03 to 0.07, or 0.32 to 0.44 under Reduce Motion;
     - after 50 ms: 0.03 to 0.07, or 0.28 to 0.38 under Reduce Motion;
     - with no task: as the cure;
     - in WebKit: as the cure.

     On the trial the lane's real-time stream cells are green in Chromium (the first copy's `probe-trial-streams-chromium.json`: `set`, `stream20`, `display`, `uneven`, `resume`, `accel`, light, with and without Reduce Motion). The slider's units pass 108 of 108. It is a pointer, not the cure: the lane reads it in its seeking cells and in WebKit. Add the `heavy` cell, at 50 and 150 ms, to the gate in both engines.

2. **A value written from outside now runs a frame callback that throws where the DOM has no Web Animations, so a site's unit tests fail.**
   - The set path calls BM-5's `markTravel()`. Two frames later, its callback calls `travelRunning(root)` (`Slider.vue:1419-1423`, `:1431-1435`), which calls `root.getAnimations` with no guard. The row's own readers guard the same call (`travelLeft`, `startOnWriteFrame`). happy-dom 20.10.6 implements `getAnimations` on no element, and jsdom 29.1.1 does not implement it at all. vitest 4.1.8 re-throws a window error as an uncaught exception, and the run exits non-zero.
   - Glass's own suite never sees this, because `tests/setup.ts:148` stubs `HTMLElement.prototype.getAnimations` for every test.
   - **My site-style test** (`critic-r3/consumer/slider.consumer.test.ts`, happy-dom, no setup file) mounts a Slider, waits, writes a value from the page and waits 120 ms, then does the same with a key step. Results:
     - on the stack, one `TypeError: root.getAnimations is not a function`, from the key step (BM-5's own);
     - on the cure, two: the set and the key step;
     - in both, the run exits 1 (`b-consumer-stack.txt`, `b-consumer-cure.txt`).
   - **keyframes.js** (read, not run). Its demo tests run in jsdom. `test/demo/setup/jsdom-layout.ts` fills three gaps glass opened before (`elementsFromPoint`, `ResizeObserver`, `scrollIntoView`), not this one. `transport-follows-the-group.test.ts` mounts the transport and waits 800 ms. It then paints the group, so the bar's value is written from outside and the write is a set. It then waits 150 ms, long enough for jsdom's frames to run the callback. On 11.1.0 and on the stack that write marks nothing, so the test passes; on the row it fails.
   - **The atlas repository** runs its unit suite in happy-dom with no setup file (`vitest.config.ts`). It stubs `getAnimations` on one element in one spec (`tests/unit/svf/edition.spec.ts:231`).
   - SITES' letters do not mention it.
   - **Cure.** Use one reader: `markTravel`'s frame check uses the row's guarded `travelLeft(root) > 0`, and `travelRunning` goes. That also cures BM-5's key step. Add a unit case that runs with the setup's stub removed.

### Notes (not blocking)

- **Missed frames beyond one.** The first copy's seeking `miss` cell (`glide-miss-chromium.json`) writes on every frame and misses 2, 3 or 5 frames at 350 ms, at 60 and 120 Hz, light and dark, with and without Reduce Motion. The thumb holds 1, 2 or 4 frames, then steps at most 1.18, 2.12 and 2.09 times the stream's advance in a frame. Under Reduce Motion at 60 Hz the 5-frame miss steps 2.93 times. A gap over three intervals is a pause, and the cubic turn out of it starts at up to three times its mean speed. The stack holds 2, 3 or 5 frames and steps 3, 4 or 6 times. WebKit reads the same steps, within 0.01 px, and the same holds as Chromium in all 8 of its forms (light; `b-glide-miss-webkit.json`). The CHANGELOG's "A missed frame, or a clock that speeds up, no longer makes the thumb hold a frame and then jump" holds for one missed frame (the lane's `dropped`). It should say that a stall of several frames holds one frame fewer than before and then steps at most about twice the clock's step, three times under Reduce Motion.
- **The departures still wait for the orchestrator's ruling.** These are the `2D` quiet, the trail of one and a half intervals, and a display-rate clock that never lands. Section 6's reply to atlas, sent at 00:50, says "a clock that writes every frame lands each frame, as now". The row departs from that sentence. Atlas has no clock, so its letter here is unaffected, but the sent reply no longer matches the release.
- **The value.js letter** says a typed colour "glides each channel to its value over 200 ms, on a spring that stops at the value". A colour typed a keystroke at a time writes 200 to 400 ms apart. Those writes glide linearly over 200 ms (the `2D` quiet). Only a write after 400 ms of quiet rides the spring.
- **WebKit's one seeking form that started no transition** (LANDING, (e) on `shape4`, 120 Hz, light). I ran the stream cells in WebKit on the cure and the corners lane's latest: light and dark, 60 and 120 Hz, with and without Reduce Motion (`b-glide-stream-webkit.json`). All 16 forms are green, and each of the 384 writes they record started a transition. The fault did not recur, and its cause is still not known.
- Under Reduce Motion, the `idle` forms' first frame reads up to 0.59 on the cure and the trial alike, so the cell reads them red. That is the 100 ms ease-out's first frame, not a fault; the cell's half-travel bound wants a Reduce Motion form of its own.

### Read and holding

- **Round 2's items.** Nothing lands: `paced`, `frameMs` and the frame thresholds are gone. The cadence cells `resume`, `accel`, `dropped` and `quant` are green on the cure and the corners lane's latest in Chromium, 8 of 8 each (the first copy's `glide-lane-chromium.json`). The text is restated in the CHANGELOG, SITES and the letters as LANDING lists.
- **The lane's seeking cells** (a) `set`, (b) and (e) `stream`, (c) `display`, (d) `linked` and (f) `presets` are green, 8 of 8 each, on the cure and the corners lane's latest in Chromium (the first copy's run). I did not run them again in WebKit; the lane's `r6` readings hold there.
- **The lane's real-time cells.** In Chromium, light, with and without Reduce Motion, the cure and the corners lane's latest are green on `back`, `backResize`, `hiddenResize`, `clampResize`, `resize`, `inplace`, `grab` and `keyAfterStream`. `valuejs` lands with the site's rule and glides with `translate` added (23 frames between). `edd` lands while the block stands and glides without it, and a key step leaves the thumb at level 3 (`probe-lane-rest-chromium.json`). The stream cells `set`, `stream20`, `display`, `uneven`, `resume` and `accel` are green on the cure (`probe-trial-streams-chromium.json`).
- **BM-5's own cells** on the cure in Chromium: 132 of 132, and its round-4 cells 12 of 12 (`bm5-chromium.log`, `bm5r4-chromium.log`).
- **Units and bytes** (the first copy's). The slider's unit files pass 108 of 108 in 17 files on the cure, the corners lane's latest and the trial, and 95 of 95 in 16 on the stack. The component goes from 10,053 to 10,642 B gzipped (+589). The sheet stays at 3,228 B (3,227 on the corners lane, its own change).
- **No new public name.** No prop, emit or export is added. `--slider-step-duration` and `--slider-step-curve` are BM-5's, now also written inline. `motion="off"` takes the 100 ms `--duration-instant`, as the CHANGELOG says.
- **The register lint** is clean on LANDING, the CHANGELOG, SITES, ROOT and this round. The `src` lines the cure adds carry no internal id: "lane" there is the `.slider-lane` element. The letters are signed "Thanks, Mike".
- **Not run.** The lane's seeking and real-time cells in WebKit; BM-5's cells in WebKit; the type check; the 12 files that reach the Slider; any site's suite against the row.

### Disk

Every figure above has been read, so my trees and pages can go. At 12:50 the permission check refused `rm -rf` on `trees/harness-c3trial`, by its literal path, as the brief said it would. I did not try the others, and I added no line to `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are for the owner, or the lane's close, to delete:

| Path | Size | What it is |
|---|---|---|
| `trees/c3` | 32,976 KB | the archive tree, its own git root. Branches `stack`, `cure`, `row`, `shape`, `shapecure` and `trial`, and tag `bm5`; checked out on `cure` and clean |
| `trees/harness-c3stack`, `-c3cure`, `-c3shapecure` | 2,004 KB | the seeking and real-time pages from `stack`, `cure` and `shapecure` |
| `trees/harness-c3stackS`, `-c3cureS`, `-c3trialS` | 2,012 KB | the same pages with the `heavy` and `stall` cells, rebuilt at 12:34 |
| `trees/harness-c3trial` | 668 KB | the pages from `trial` |
| `trees/harness-c3bm5cure` | 1,140 KB | BM-5's witness pages from `cure` |

The record keeps `critic-r3/` (3.3 MB): the scripts, the readings and the site-style test. The scripts are `stack.sh`, `units.sh`, the witness with its `heavy`, `stall` and `miss` cells, `seat.sh`, the two WebKit run scripts and `heavytable.py`, and BM-5's witness pointed at `trees/c3` (`bm5/`). The site-style test is in `consumer/` with `consumer.sh`. `stack.sh` rebuilds the tree from a fresh archive, and `witness/build.sh` rebuilds a page from it. The draft of this round in the session scratchpad is superseded by this text.
