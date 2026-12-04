# The Blob lane (B7): critique

## Round 1 (critic, claude-opus-5-5, 2026-12-04 from 01:03)

Read: RELEASE-TRAIN.md section 1.1's Blob table, 2.2, 2.3, B7 in section 5 and section 8 whole; RELEASE-TRAIN-CHECK.md rounds 1 and 2 (L6 names O-325 (b) and O-324 (d), L9 (d) names row 127); the 13:34 brief update; ROOT.md, LANDING.md, SITES.md and the nine patches whole; the BM-15 working-tree diff; `tools/` (probe.mjs, Page.vue, the build, run, sim and unit scripts) and the readings' logs. Source read on the stack: `createCanvasLifecycle.ts`, `visibility.ts`, `backingSize.ts`, `useCanvas2D.ts`, `useWebGPUCanvas.ts` (the device-loss route), `useBlobSatellites.ts`, `satelliteKinematics.ts`, `blobSimulation.ts`, both upload legs, `Blob.vue`, `useFourierField.ts`, `usePointerVelocityField.ts`, `useConstellation.ts`, the blob barrel, `config.ts` and package.json's subpaths. Consumers read from origin/master: value.js `b447e4304` (HeroBlob.vue whole), keyframes.js `64535530`, daraksha `2ae018b`, atlas (sci-report `bbcbd503`), fourier-analysis `8fa4188`, gaggle `648b2b05`, hassio-config `a820751bb`. `~/Programming/.u-build/lv-atlas` does not exist on this machine.

Base: release/11.2.0 at `64ba4a8df` (read with `git -C ~/Programming/.glass-release-1120 log`). It is two commits past the seat's `88bb811f3` (`2f2050b53`, the springs' arrival clock, and `64ba4a8df`, the overlay squish); neither touches a file in this lane. release/11.1.2's head `7d760cd54` is an ancestor of it. Trees: `trees/crit-base`, `trees/crit-stack` (the nine patches in LANDING's order, one commit each) and `trees/crit-1112`, each its own git root, and the page builds `trees/dist/critbase` and `trees/dist/critcure`. The permission check refused this seat's `rm -rf` of the three trees, so they (27 to 28 MB each, with `node_modules` linked) and the two page builds (3.2 MB each) are still on disk for the owner to delete. Nothing is logged in `DELETED.tsv` for them. Witness scripts in `tools/critic-r1/`, readings in `readings/critic-r1/`.

### Verdict: holds after fixes

Rows 121, 124, 127b, 127d and 126 hold. Row 121's cure is the root, and this round's rerun of the math film on 64ba4a8df agrees with the seat's. Four items block: 127a's ease passes through grey on a colour across the wheel; 127c's eased pause cannot reach the Canvas2D surfaces and costs color's software tier 0.4 s of frames that SITES does not mention; 209 claims a repaint on a tab's return that the code does not make; and LANDING does not mark each fix for rc.4, 11.2.1 or an 11.1.x patch as the 13:34 brief asks. This round read 127a, 127b and 127c's park in Chromium (light, dark, Reduce Motion) and in WebKit (light), and 126 in Chromium (light, dark). 127a's dark case with a token colour is still unread.

### What holds

- **Row 121.** The math film (`tools/sim.sh`, 600 s at 60 Hz) on 64ba4a8df: on the base the hero's largest satellite step is 74.3 px (seed one) and 78.0 px (seed two), every jump a beat's first or last frame (26 and 26, 18 and 17); on the cure 1.67 px and 1.67 px, with no jumps. The mood film: 66.5 px and 662 backward-spinning frames on the base, 1.70 px and none on the cure. The defaults are the same on both (0.62 px). The angle fold in `tick` is the right algebra (the phase moves by `angularSpeed × (old − new) × elapsed`, so the angle carries on). A beat cannot start inside the orbit blend (the orbit lasts at least 8 s, the blend 2 s), so the drawn point the gather starts from lies on the orbit's direction. `FISSION_GATHER_END` is on no barrel or subpath. The browser films stand as read by the seat (`readings/film-*.log`; frame intervals base max 14 ms, cure 11.6 ms on the GPU lane). BM-15 carries the reading and its source.
- **Row 209, the visible path.** A wake on a paused surface paints one held frame (unit witness below: 1 render, base 0). `resume()` no longer measures. The ResizeObserver box is the layout box, so color's emerge pose (scale 0.35) no longer sizes the backing low: the first observation lands after the first settle measure, and the second settle measure stands down. A size change on a reduced or paused surface now repaints, where the base left a cleared buffer.
- **Row 124**, over 209. The WebGPU device loss reaches the same `rebuild` (`useWebGPUCanvas.ts:387-404` call the lifecycle's rebuild), so the cure covers that path too. ROOT's "takes a different route" should say so.
- **Row 127b.** Read here in headless Chromium (WebGL2): the first drawn frame is at opacity 0 with the hold on the cure and at 1 on the base; at 1.5 s both are at 1 with the bloom fired. The same in dark in Chromium and in light in WebKit (`crit-chromium-dark.json`, `crit-webkit.json`). Under Reduce Motion both paint their first frame at 1, with no hold and no bloom (`crit-chromium-reduce.json`).
- **Row 127d.** `reset()` holds the smoothed position at the live target (`usePointerVelocityField.ts:265-277`), so the event's position, then the reset, seats the field as ROOT says. The shared field is unchanged. The witness drives the parts, not the patched handler, and no test ships; acceptable with the "not run" line.
- **Row 126.** Read here on a paused hero and on glass's defaults after the loop rests: a fresh config object (body 0.36, two satellites) redraws the new body on the cure (paused: 1 paint, area 10459 to 13622; resting: 4589 to 12805) and leaves the base's as it was (paused: 0 paints; resting: 4612 to 4922). Dark reads the same (paused: 10492 to 13642 on the cure, 0 paints on the base). The palette watcher's wake carries the paused case. The Proxy is safe here: no reader spreads, keys or clones the config.
- **Stacking.** Every patch applies on 64ba4a8df and on 7d760cd54, alone and in LANDING's order, except 127c alone (cut over 209 and 124), as LANDING says. On 7d760cd54 they apply over the ports lane's 11.1.x order (44, 45, 47, 48, 51, 53, 54, 60, 61, 62, 64a) with 52a's hunks in this lane's files taken from `5239d467e`; the file `52a-no-overshoot-past-panel.patch` itself does not apply with `git apply` (no valid patches in input), which is the ports lane's to look at. No open patch under dock-rail, sheet-rows, slider-1112 or surfaces-1112 touches a file in this lane. Dock-frames' Aurora change (row 33) is on both heads (`0f76cef5b`).
- **Semver.** No new public name. `BlobFrameState`, `CanvasVisibilityDeps` and `sizeBacking` are internal; `PALETTE_EASE_MS` and `FISSION_GATHER_END` sit in modules no barrel or subpath re-exports (`blob/index.ts`, `blob/config.ts`).
- **Suites.** The whole vitest suite on both trees with `--maxWorkers=2`: 2,689 passed and 39 failed on each, the same 39 (dist-, docs- and build-bound; `readings/critic-r1/full-suite.txt`). `vue-tsc --noEmit` is clean on the stack; the test config fails on the base's own `fourier-math` import, as before.
- **Writing.** ROOT, LANDING, SITES and every added patch line pass the register lint, and no src comment carries an id.

### Blocking

**K1. Row 127a: a colour across the wheel eases through grey.** The ease runs a straight line in OKLab. Between two hues far apart that line passes near the axis: for color's own pair in the palette cell, `oklch(0.62 0.15 250)` to `oklch(0.72 0.17 40)`, the midpoint's chroma is about 0.04. Read here (cell `palette`, the body's mean chroma per drawn frame):

| | before | lowest | after |
| --- | --- | --- | --- |
| Chromium, light: base | 0.147 | 0.098 (the end, in one frame) | 0.098 |
| Chromium, light: cure | 0.137 | **0.052** (frame 9) | 0.088 |
| Chromium, dark: cure | 0.137 | **0.052** (frame 10) | 0.088 |
| WebKit, light: base | 0.147 | 0.097 (in one frame) | 0.097 |
| WebKit, light: cure | 0.137 | **0.051** (frame 8) | 0.088 |

(`crit-chromium.json`, `crit-chromium-dark.json`, `crit-webkit.json`; WebKit drew on the Apple GPU.)

The body loses 41 % of its final chroma and 62 % of its starting chroma on the way, and sits below its final chroma for about 16 drawn frames. This is the grey transit the owner has named on this hero ("pulses to gray", `viz-reveal.css`'s header; color's §0.3 "too gray" family in HeroBlob.vue's wake-gray note). A pick from a far swatch, a harmony change or a typed hex all take it. Cure at the root: ease each slot in OKLCh along the shorter hue arc, with L and C linear, falling back to OKLab when either end is near the axis (C under about 0.02, where the hue is undefined). Read the chroma per frame again on the cure, in both engines.

**K2. Row 127c: the eased pause reaches only the surfaces that draw at the lifecycle's own time.**
- `useCanvas2D` (public, `@mkbabb/glass-ui`) draws at `performance.now()` (`useCanvas2D.ts:179`), not at the eased clock. So a pause on any Canvas2D surface (Constellation, or a site's own `useCanvas2D`) now runs 24 more frames at full speed for 400 ms and then stops dead, and `isRunning()` reads false the whole time (`tools/critic-r1/crit-c2d-pause.test.ts`: base 0 renders after `suspend()`, cure 24, every step 16.7 ms). Constellation's freeze park (`useConstellation.ts:439-444`) pays the same 0.4 s of frames on every palette flip.
- color's software tier parks its hero two frames after `ready` to take the bead's raster off the main thread (HeroBlob.vue, the X-W11 note: about 83 ms a frame on its measure). On the cure that park draws for another 0.4 s: 30 paints after the pause in headless Chromium on SwiftShader, 0 on the base (`swpark`); in WebKit, 25 paints with the last at 409 ms, 0 on the base. This machine's SwiftShader drew them with no long task; on color's measure it is about five long tasks per park. SITES tells color the opposite ("it costs no extra frame").

Carry the eased clock into the Canvas2D time base (for example `time: (e) => origin + e * 1000`, with `origin` taken at arm), so a Canvas2D pause eases too, or keep Canvas2D on an immediate park; then state color's cost in SITES and ROOT. A smaller edge: a pause set while the surface is off screen leaves `rate` at 1, so the play after it starts at full speed.

**K3. Row 209: no repaint on a tab's return.** ROOT's cure says "A surface parked off screen or in a hidden tab still paints when it returns", and the patch's comment says the same. The content-visibility and intersection reveal paths call `wake()` after their resume; `onVisibilityChange` does not (`visibility.ts:66-69`). So a paused surface that takes a change while its tab is hidden keeps its old frame when the tab returns (`crit-c2d-pause.test.ts`, second cell: 1 render for a visible wake, 0 after the tab returns). With 124, a context restored while the tab is hidden leaves a paused hero blank on return, which is row 124's own failure. Cure: wake on the tab's return, as the other reveal paths do, and add the cell.

**K4. LANDING does not mark each fix for rc.4, 11.2.1 or an 11.1.x patch.** The 13:34 brief asks for one of the three per fix. LANDING's states say "11.2.0 and 11.1.x", and only ROOT's row 121 names rc.4. Give each row its release, and 127c's 11.1.x line its ruling or its owner.

### Witnesses still unread

- **Dark.** No seat cell ran in dark (`probe.mjs` fixes `colorScheme: "light"`). This round read the palette, reveal and parked-config cells in dark in Chromium, with the light results (above). The flip itself is unread, and for 127a it matters: a Blob whose colour is a token (`color="var(--primary)"`) re-resolves on the scheme flip and now eases for about half a second after the page's own change. Read that flip in both engines.
- **Reduce Motion.** No seat cell ran under it. Read here in Chromium: 127b holds; under Reduce Motion a colour change lands in one frame on base and cure alike (127a's snap, `crit-chromium-reduce.json`). The reduced crossfade is O-350's second half (B11); route a line there. The WebKit cell under Reduce Motion in dark was queued twice for the `webkit` lock (01:42 and 01:53) and stopped by this seat at 02:13 while another session's run held the lock; it was not refused and is not run.

### Should fix

- **S1. Row 126 and the count sync.** Lowering the satellite count while the removed satellite is mid-beat strands the single-fissioner token, and no beat fires again for the life of the Blob (`crit-fission-strand.test.ts`: 0 beats in the 830 s after the change, against 23 and 28 when the same change lands outside a beat, on both seeds). The fault is in `syncCount` and is reachable on the base through an in-place mutation (color's BlobPane writes into the app config). Row 126 adds the fresh-object path, and its claim leans on that sync. Release the token in `syncCount` when its satellite is cut (one line), in 126 or as its own row.
- **S2. SITES.** atlas mounts no Aurora: atlas's code on origin/master imports none of the Aurora, the Blob, the FourierField or Constellation, so its line belongs with Home Assistant's. Constellation (the Canvas2D surface) is not mentioned. color's note needs K2's cost.
- **S3. 127a alone.** LANDING says 127a stacks alone. Alone on a head, the first frame after a park steps with the 50 ms clamp (`1 − e^(−50/160)` = 0.27), so the fifth-a-frame bound holds after a park only over 127c. Say so in its stack column.
- **S4. Row 122.** It changes the look of every palette Blob, glass's defaults included, and does not make color's predicate pass; under the patch rule that is not a fix. Route it to BM-15. The 0.7982 is FBM_GAIN's octave sum written by hand in both legs; derive it from the `FBM_GAIN` each shader module already holds.
- **S5. Row 121's WebKit base film** ends at 20 s, so the beat's end (25.1 s) is red in Chromium only. The math film covers it; one 30 s WebKit base film would complete the pair.
- **S6. The snap.** The remaining 4 to 15 % area swings a frame, alternating in sign at 22.2 to 22.7 s, look like the body-pulse ring from the snap's kick (`onPinchSnap`) more than the reach curve. Splitting the two would give BM-15 the lever.
- **S7.** No row ships a test. The suites are unchanged, so nothing bites in CI if a row regresses.

### Rows, as this round reads them

| row | state |
| --- | --- |
| 121 | holds; mark rc.4 and 11.1.x (K4) |
| 209 | blocked by K3 |
| 124 | holds over 209; carries K3's hidden-tab case |
| 127c | blocked by K2 |
| 127b | holds |
| 127a | blocked by K1; dark unread |
| 127d | holds (unit cell, no browser) |
| 126 | holds; S1 |
| 122 | route to BM-15 (S4) |
| 123, 125, 212, O-325 (b) | read as the seat placed them; not re-run |

### Not run by this round

- Real Safari and iPhone.
- Chrome for Testing on the GPU lane: the cells here need no GPU, and the seat's frame timings stand.
- Dark with a token colour across a scheme flip, in either engine.
- WebKit under Reduce Motion, and WebKit in dark (the lock wait above); row 126's cell in WebKit.
- The long-task cost of K2 on a slow software tier.
- color's own pages.

## Round 2 (critic, claude-opus-5-5, 2026-12-04 from 02:46, resumed 03:45)

Read: RELEASE-TRAIN.md section 1.1's Blob table, 2.2, 2.3, B7 in section 5 and section 8 whole; RELEASE-TRAIN-CHECK.md round 2 (L6 names O-325 (b) and O-324 (d), L9 (d) names row 127); the 13:34 brief update; round 1's critique; ROOT.md, LANDING.md, SITES.md and the ten patches whole; `tools/probe-r2.mjs`, `tools/app/Page.vue`, `tools/run.sh`, `tools/build.sh` and round 2's readings. Source read on the stack: `createCanvasLifecycle.ts`, `visibility.ts`, `backingSize.ts`, `useCanvas2D.ts`, `useWebGPUCanvas.ts` (the validation probe's park), `blobSimulation.ts`, `useBlobSatellites.ts`, `exitClock.ts` (`frameStep`), `color/index.ts` (`cssToOklch`, `oklchToGammaRgb`, `deriveBlobPalette`), `Blob.vue`, `useFourierField.ts`, the Aurora runtime's render time, the barrels and package.json's subpaths, ci.yml and release.yml. Consumers read from origin/master: value.js `b447e4304` (HeroBlob.vue's ramp, `onEmergeEnd`, `repaintParked` and the software-tier park), atlas (`~/Programming/atlas` `e46ec71`: the Aurora host's activity belt and Constellation's host).

Base: release/11.2.0 at `1520836d4`, the build seat's. It moved to `b3939cbb8` during this round (five sheet and type commits: `c454c056f`, `a40a378e9`, `11c92fbc3`, `121063eec`, `b3939cbb8`); none touches a file any of the ten patches touches (`git diff --quiet 1520836d4 b3939cbb8 -- <those files>`), so every patch applies there as on `1520836d4`. release/11.1.2 is at `7d760cd54`. CI on `1520836d4` is green (`npm run typecheck` among its steps). Trees: `trees/crit2-base` (the base), `trees/crit2-stack` (the ten patches in LANDING's order, one commit each), `trees/crit2-1112` (`7d760cd54`, the ports lane's 11.1.x order, then the ten), and the page build `trees/dist/c2land`: the nine rows LANDING marks ready, without row 122. Scripts in `tools/critic-r2/`, readings in `readings/critic-r2/`.

### Verdict: holds after fixes

Round 1's four blocking items are cured: 127a no longer passes through grey, a Canvas2D pause parks at once and color's slow tier parks at once, a paused surface paints a change on the tab's return, and LANDING marks each row's release. Three items block. Rows 121 and 126b ship tests that fail `npm run typecheck`, which CI and the release workflow run, so landing either turns the branch red. Row 127c's ease-or-park decision reads one frame's interval, so at 30 Hz the frame's jitter decides it, and at 60 or 120 Hz one late frame stops the field dead. Row 209's cure for a Blob mounted `paused` does not reach the WebGPU path, where the pipeline-validation probe parks and plays on the owner's own reason and erases the pause.

### What holds

- **Round 1's K1, 127a's grey transit.** Read again on a build without row 122 (`c2land`), Chromium headless (WebGL2): the hero's mean chroma runs 0.147 → lowest 0.097, which is its end value, with no frame below it, in light and in dark; the largest step of its mean colour is 0.035 of a 0.378 path (9 %), over 35 frames. The base lands in one frame (0.257 of 0.259). Playwright WebKit in dark (WebGL2, Apple GPU) reads the same: lowest 0.097, the end, with no frame below it, and a largest step of 0.040 of 0.377 (11 %), where the base lands in one frame. The token palette across a light-to-dark flip: base one frame (0.537 of 0.540), `c2land` 44 frames in Chromium with a largest step of 0.032 (6 %) and 37 frames in WebKit with 0.044 of 0.547 (8 %), the chroma never below its start in either. The settled frame paints `resolveColor` and the eased frames `oklchToGammaRgb` of the same OKLCh, so the resting colour is the base's (no change to any resting look from 127a).
- **Round 1's K2.** `wallClock` parks a Canvas2D pause at once (`fieldClock`'s Canvas2D cell), and color's measured 83 ms tier parks at once (the build's 93 ms browser cell and `fieldClock`'s 83 ms cell). The FourierField (`onFrame(timeSec)`) and the Aurora (`getRenderTime(elapsedSec)`) both draw at the lifecycle's time, so the eased clock reaches them, as SITES says. atlas pauses its Aurora on idle and on a hidden tab through `pause()` (its activity belt); that pause now eases on the shader path and is inert on its CSS default, as SITES says. On the GPU lane (WebGPU, `c2land`): 49 frames to 408 ms after the pause, the play from 0 (base: 0 frames, then a 141.1 px first frame).
- **Round 1's K3.** `owesFrame` carries a change made while parked to the return. In dark, in Chromium headless and in WebKit (`c2land`): 0 paints while hidden, 1 on the return with the new hue (32°), 0 on a return with no change; the base 0, the old hue (241°).
- **Round 1's K4.** LANDING marks each row for rc.4 (or the next 11.2.0 candidate), 11.2.1 and an 11.1.x patch, and names the orchestrator as the owner of 127c's 11.1.x line.
- **Reduce Motion.** Chromium headless: a pause lands at once on both builds, and the play's first frame jumps 28.5 px on the base and 0 on `c2land`. A colour lands in one frame on both (B11's, as routed).
- **Row 209's other claims.** Color's resume-and-pause pair costs one frame: the Blob's own colour watch (pre-flush) queues its held paint before color's post-flush `repaintParked` frame, so the pair's resume finds the frame already painted (`paintedThisFrame`) and schedules instead of drawing. The ResizeObserver box is a transform-free layout box; no Blob, Aurora, FourierField or Constellation canvas carries a scale transform (the Blob's 160 % canvas is sized, and only translated), so no backing drops. On the WebGL2 path the mounted-paused cure works: a Blob mounted `paused` and then played draws 100 frames in 1.5 s in Chromium and 91 in WebKit on `c2land`, against 0 on the base in both. (WebKit drew the WebGL2 path in both of its cells.)
- **Rows 124, 127b, 127d, 126, 126b** (behaviour) hold as round 1 read them; 126b's one line hands the token back, and the build's cell bites on the base.
- **Row 122** is routed to BM-15, not marked ready, and its `FBM3_SPAN` is derived from `FBM_GAIN` in both legs.
- **Tests.** The seven shipped tests: 13 of 18 cells fail on the base, all 18 pass on the stack and on `crit2-1112` (`readings/critic-r2/shipped-*.txt`). The whole vitest suite on the stack (`--maxWorkers=2`): 2,707 passed and 39 failed, the same 39 as round 1's base list (dist-, docs- and build-bound; `full-stack.txt`).
- **Stacking.** `tools/critic-r2/applycheck.sh` (a scratch index, no working tree touched): on `1520836d4`, on `7d760cd54` and on `7d760cd54` over the ports lane's order, every patch applies alone except 127c (cut over 209 and 124), and all ten apply in LANDING's order. No patch under dock-rail, sheet-rows, slider-1112, surfaces-1112, dock-frames, specular or repin-ink (165 patches) touches a `src/` file in this lane.
- **Semver.** No new public name: `CanvasFrameHooks` (with `wallClock`), `BlobFrameState`, `sizeBacking` and `CanvasVisibilityDeps` are on no barrel or subpath; `PALETTE_EASE_MS` and `FISSION_GATHER_END` sit in modules no barrel re-exports; `useCanvas2D`'s options and handle are unchanged.
- **Writing.** ROOT, LANDING and SITES pass the register lint, and no added src comment carries an id.

### Blocking

**K1. Rows 121 and 126b: their tests fail `npm run typecheck`.** `typecheck` is `vue-tsc --noEmit && vue-tsc --noEmit -p tsconfig.test.json`; ci.yml runs it after `npm ci`, and release.yml and `prepublishOnly` run it too. The tests config reports, on the stack and on `crit2-1112` (`readings/critic-r2/tsc-*.txt`):

```
tests/components/custom/blob/blob-fission-count.test.ts(31,13): error TS2322: Type 'boolean | undefined' is not assignable to type 'boolean'.
tests/components/custom/blob/blob-fission-jitter.test.ts(42,60): error TS2322: Type 'boolean | undefined' is not assignable to type 'boolean'.
```

`MetaballSource.fissioning` is optional (`types.ts:44`). (The tests config's two `fourier-math` errors are this machine's linked `node_modules`; CI is green on the base with the same step.) LANDING's "vue-tsc --noEmit clean" read the source config only. Cure: read `s.fissioning === true` at both lines, and run `npm run typecheck` whole on the stack.

**K2. Row 127c: one frame's interval decides whether a pause eases.** `easesPause` compares `frameMs`, the last frame's interval alone, with 1000/30 ms exactly. Unit cells (`tools/critic-r2/unit/crit2-clock.test.ts`, the lifecycle as shipped):

| loop | the frame before the pause | frames after the pause |
| --- | --- | --- |
| 30 Hz | 33.0 ms | 13 (eased) |
| 30 Hz | 33.7 ms | **0 (stops dead)** |
| 60 Hz | 34 ms (one dropped frame) | **0** |
| 120 Hz | 33.5 ms (one late frame) | **0** |

At 30 Hz (an iPhone in Low Power Mode, a throttled iframe) the pause is a coin toss, and on a 60 or 120 Hz display one late frame before the pause brings back the base's dead stop. LANDING's "eases over 0.4 s where the loop runs at 30 Hz or faster" holds only while every frame is on time. Cure: decide on the loop's rate, not one frame. For example, take the shortest of the last three intervals, and compare it with a bound that has room, such as the simulation's own 50 ms clamp. color's 83 ms tier still parks at once. Add the four cells above to `fieldClock.test.ts`, and correct SITES' "a device drawing slower than 30 frames a second" to match.

**K3. Row 209: a Blob mounted `paused` still freezes after its play on the WebGPU path.** ROOT says "a pause set before the canvas exists is applied when the canvas is made". On the WebGPU path, `useWebGPUCanvas.ts:449-459` then parks across the pipeline-validation probe with the owner's own reason, `suspend("manual")`, and plays with `resume("manual")`. The play deletes the owner's pause. The lifecycle then reports `running: true`, and the Blob's later play (`resume("manual")`) finds nothing to resume and draws nothing.
- Chromium on the GPU lane (Chrome for Testing, `engine: webgpu`, `apple · metal-3`; the probe runs only on a WebGPU device): a Blob mounted `paused` and then played draws **0** frames in the 1.5 s after the play, on `c2land` as on the base. A pause and play after that runs on both builds (122 frames).
- On the WebGL2 path (`gl=1`, no probe) the cure works: 100 frames, against 0 on the base.
- Unit cell (`crit2-clock.test.ts`): a field paused before arm, then parked and played across a probe, reports `running: true` and draws 20 frames in 20.
- WebGPU is the Blob's first choice in Chromium, and in Safari wherever it has WebGPU. The base freezes here too, so nothing regresses, but the row's claim holds on WebGL2 only.
- Cure at the root: give the probe its own park, either an internal suspend reason or a resume of only the park it made, so it never touches the owner's. Then read the mounted-paused cell on the GPU lane.
- This also stops every WebGPU boot from easing in from rest. Today the probe's `resume("manual")` eases the rate from 0 at each boot, where the WebGL2 path starts at full speed.

### Should fix

- **S1. 127a: a change of stop count lands in one frame.** `easePalette` truncates or extends `stops` at once, and the shader spaces its ramp over the count (`crit2-palette.test.ts`):
  - 4 to 3 stops: the fourth stop goes in one frame, and the ramp's last stop jumps from (0.612, 0.631, 1.000) to (0.396, 0.616, 0.984);
  - 4 to 0: the palette gives way to the base colour in one frame;
  - 3 to 4: the ramp re-spaces in one frame.
  color always derives four stops, so this does not reach color. It reaches glass's demo and any site whose harmony changes the count. Ease the count too: ease a dropped stop onto its neighbour before it goes, and seat an added stop at its neighbour's place on the ramp. Otherwise state the cut in ROOT and SITES.
- **S2. 127a: a colour changed inside the 0.4 s eased pause lands in one frame on a body that is still moving.** The snap keys on the simulation's `paused`, which no longer means the loop has stopped (`crit2-palette.test.ts`: (0.184, 0.541, 0.863) to (0.984, 0.475, 0.290) in one frame). Snap only on a held frame, where the frame clock does not advance.
- **S3. 127a: a swing of half the wheel splits the ramp.** Each slot takes its own shorter arc. Within about a degree of 180°, gamut mapping leaves the stops' turns on both sides of the tie (`crit2-opposite.test.ts`, color's own ramp):
  - `oklch(0.62 0.15 250)` to `oklch(0.62 0.15 70)`: turns −180, +180, +180, +180, and 10 frames in the stops sit at 103°, 4°, 21° and 38°;
  - `oklch(0.7 0.2 150)` to `oklch(0.7 0.2 330)`: the stops sit at 3°, 258°, 281° and 301°.
  So a body stop crosses the wheel the other way from its ramp. At 178° and 182° all four turn together. Ease a palette's stops by one shared turn, the base colour's.
- **S4. The record's cure builds carry row 122,** which is routed. This round read 127a's palette and flip, 127c's pause and 209's return on `c2land`, the nine rows without 122, and they hold (above). Name the landing build in ROOT's readings.
- **S5. LANDING's head line** names `1520836d4`; the head is now `b3939cbb8`, which changes no lane file. Its "Checks on the cure" should name `npm run typecheck` (both configs) once K1 is cured.

### Rows, as this round reads them

| row | state |
| --- | --- |
| 121 | holds in behaviour; blocked by K1 (its test) |
| 209 | holds on WebGL2 and on every return path; blocked by K3 (mounted `paused` on WebGPU) |
| 124 | holds over 209 |
| 127c | blocked by K2 |
| 127b | holds |
| 127a | holds (light, dark, flip, without 122); S1 to S3 |
| 127d | holds (unit cell, no browser) |
| 126 | holds |
| 126b | holds in behaviour; blocked by K1 (its test) |
| 122 | routed to BM-15, as LANDING says |
| 123, 125, 212, O-325 (b) | read as the seat placed them; not re-run |

### Not run by this round

- WebKit under Reduce Motion: all four cells (the pause and the palette, base and `c2land`) timed out waiting for the page's first paint, on both builds. The page attaches its paint listener after mount, and under Reduce Motion the Blob draws one frame at arm, so the cell most likely missed it. That is the harness, not a reading of the Blob, so these cells are unread.
- WebKit on its WebGPU path: Playwright WebKit drew WebGL2, so K3's WebGPU cell ran in Chromium only.
- The flip from dark to light: the cell toggles `.dark` on a page that starts dark, and that toggle changed neither build (a 0.002 to 0.003 path on both), in either engine, so the dark start's flip is unread in Chromium and in WebKit.
- Real Safari and iPhone, a real tab switch, a real software-raster device, and color's and atlas's own pages (consumers are read-only).
- A WebGPU device loss in a browser; the FourierField in a browser.
- Deleting the trees: the permission check refused this seat's `rm -rf` of its trees, by a variable and by a literal path, as it refused round 1's critic and the build seat. They stay for the owner: `trees/crit2-base` (28 MB), `trees/crit2-stack` (28 MB), `trees/crit2-1112` (28 MB), each with `node_modules` linked, and the page build `trees/dist/c2land` (3.2 MB). No line was added to `DELETED.tsv`, since nothing was deleted.

## Round 3 (critic, claude-opus-5-5, 2026-12-04 from 05:05)

Read: RELEASE-TRAIN.md sections 1.1 (rows 121 to 127, 209 and 212), 2.1 to 2.3, B7 in section 5 and section 8 (L6: O-325 (b) and O-324 (d)); RELEASE-TRAIN-CHECK.md round 2; rounds 1 and 2 of this file; LANDING.md, ROOT.md, SITES.md and the ten patches whole. Source read on the stack: `createCanvasLifecycle.ts` whole, `visibility.ts`, `backingSize.ts`, `useCanvas2D.ts`, `useConstellation.ts`, `useWebGPUCanvas.ts` (the probe's park and its failure path), `useGpuSubstrate.ts` (the arm and the fall), `useMetaballRenderer.ts`, `blobSimulation.ts` (the palette's ease, the held frame, `shouldContinue`), `exitClock.ts`, `useFourierField.ts` and `usePointerVelocityField.ts` (127d's seat), the Aurora runtime's render time, the blob barrel and package.json's exports, ci.yml and the byte ratchet's check. Consumers, read-only from origin/master: atlas (`~/Programming/sci-report`; `.u-build/lv-atlas` does not exist), Home Assistant, value.js `b447e4304`, keyframes, fourier, daraksha and gaggle, searched in their `.ts`, `.vue`, `.mjs` and `.js` files outside docs.

Base: release/11.2.0 at `b3939cbb8`, still the head at 05:30. Trees: `trees/c3-base` (a git archive of `b3939cbb8` without docs/, its own git root, `node_modules` linked) and `trees/c3-stack` (the nine rows LANDING marks ready, in its order, one commit each). The stack's `src/` matches the build seat's `trees/r3land` file for file (`diff -rq` empty), so the page build `dist/r3land2` is the landing build, and this round's browser cells read it against `dist/r3base`. Scripts in `tools/critic-r3/` (`shipped.sh`, `unit.sh`, `unit/c3-cells.test.ts`, `probe-c3.mjs`, `seq.sh`, and `fall-cure.patch`, a trial of K1's cure), readings in `readings/critic-r3/`.

### Verdict: holds after fixes

Round 2's three blocking items are cured. Row 121's and 126b's tests typecheck. 127c decides on the loop's pace, not on one frame. 209's WebGPU probe parks on its own reason. One item blocks: 209's cure for a Blob mounted `paused` does not reach the substrate's fall from WebGPU to WebGL2. That fall is the path of every host whose WebGPU entry point has no adapter, Playwright's default Chromium among them. The cure is eight lines in `useGpuSubstrate.ts`, read here as a trial. Two items should be fixed. 127a's shared turn sends a stop the long way round the wheel when the seed and the harmony change together. A paused Blob's new colour lands in one frame.

### What holds

- **Round 2's K1.** `npm run typecheck`'s tests config on the stack reports only the two `FourierField.smoke.test.ts` lines (`@mkbabb/glass-ui/fourier-math`, unresolved without a built `dist/`), which the base reports too (`typecheck-stack.txt`).
- **Round 2's K2.** `fieldClock.test.ts` carries round 2's four cases (30 Hz with a last frame of 33.0 and of 33.7 ms, one late frame at 60 and at 120 Hz) and an 83 ms loop's quick frame, and all pass on the stack. The pace's intervals are cleared on each park, so color's resume-and-pause pair on a parked hero still costs one frame and does not start an ease.
- **Round 2's K3.** On a stubbed WebGPU device, a Blob-like surface mounted paused and then played draws 1 frame while paused and 30 in 30 after the play on the stack. The base draws 0 and 0 (`unit-stack.txt`, `unit-base.txt`).
- **The shipped tests.** The nine files' 37 cells all pass on the stack. On the base 20 fail: the 18 bites ROOT counts, and the 2 `blob-surface.test.ts` cells, whose upload shape is 127a's (`shipped-stack.txt`, `shipped-base.txt`).
- **Reduce Motion, both engines.** This round's probe counts every `glass-field-paint` on the document in the capture phase from an init script, so the frame drawn at arm is counted. Round 2's WebKit cells missed that frame and timed out.
  - 127c, Chromium headless (SwiftShader, WebGL2): a pause lands at once on both builds (0 frames after it). The play's first frame moves 0 px on `r3land2`, against 74.7 px (light) and 72.7 px (dark) on the base.
  - 127c, Playwright WebKit (Apple GPU, WebGL2): the same, 0 px against 56.2 px and 55.1 px.
  - A new colour lands in one frame on both builds in both engines (0.257), as LANDING states and as routed to B11.
  - 127b holds nothing under Reduce Motion: the first frame paints at opacity 1 with no hold attribute, on both builds in both engines.
- **The dark-to-light flip** (unread in round 2). A light context whose page starts with `.dark`, a token colour and token stops:
  - Chromium headless: base 1 frame (0.537 of a 0.540 path); `r3land2` 48 moving frames, largest step 0.051 of 0.563 (9 %), chroma's lowest 0.0252 against an end of 0.0254.
  - WebKit: base 1 frame; `r3land2` 37 moving frames, largest step 0.056 of 0.556 (10 %).
  - Light to dark in WebKit: `r3land2` 36 frames, largest step 0.043 of 0.547 (8 %); base 1 frame.
- **127a in WebKit, dark.** The hero's colour across the wheel: 32 moving frames, largest step 0.043 of 0.377 (11 %), no frame below the end's chroma (0.097); base one frame, 0.257. A colour given 120 ms into a pause (`pauseColor`): at most 0.039 a frame while the body moves, 0.048 on the held frame, and 0.001 from the colour the playing hero rests at. The base paints nothing until the play.
- **209 where the net is built at once.** Chromium headless with the page hiding WebGPU (`gl=1`): a Blob mounted paused and then played draws 108 frames in the 1.5 s after the play on `r3land2`, 0 on the base.
- **Stacking.** On `b3939cbb8` every patch applies alone except 127c (cut over 209 and 124), and all ten apply in LANDING's order. Among the patches of dock-rail, sheet-rows, slider-1112, surfaces-1112, atlas-rows-1112 and ports-1112, only ports' 52a touches a file in this lane, and it is on 11.2.0 as `5239d467e`, under every patch. The engagement loop's `pass-15/P-E15.patch` does not apply to the 11.2.0 head; its own LANDING builds it on the 12.0.0 branch.
- **Semver.** The new internal reason sits in `CanvasSuspendReason`, which no barrel or subpath exports. `Canvas2DSuspendReason`, the substrates' and the Aurora's reason types are unchanged. `PALETTE_EASE_MS` and `FISSION_GATHER_END` sit in modules no barrel re-exports. `SatelliteInternal` already carried `startX` and `startY`. No public name is added, removed or renamed.
- **Consumers.** None imports a changed internal by path. value.js's `HeroBlob.vue` pairs resume and pause in `repaintParked` and `onEmergeEnd`, and parks its software tier two frames after ready. Under 127c the pair still costs one frame. The emerge pose's re-measure is now the observer's box. atlas's Aurora pause eases on its shader path and is inert on its CSS default, as round 2 read.
- **127d's cell drives the row's code.** `onEnter` calls `pointer.onPointerMove(e)` (the `setPointer` the cell calls, from the host's rect), then `reset()`, which holds the smoothed position at the target and zeroes the dynamics, then the flag. That is the cell's sequence, so ROOT's table reads the row.

### Blocking

**K1. Row 209: a Blob mounted `paused` stays frozen after its play when the substrate falls from WebGPU to WebGL2.**
- **The cause.** `createGpuSubstrate` starts on WebGPU wherever `navigator.gpu` exists. It builds the WebGL2 net only in `fallToWebGL2`: after a null adapter, a rejected device, or an acquire that times out (a pipeline-validation failure does not fall). `useMetaballRenderer` applies the Blob's pause with `canvasHandle.suspend("manual")` before `armAsync`. On this path the suspend reaches only the WebGPU leaf, and the net is built after it without the pause. The Blob's own `shouldContinue` parks the net after its first frame, so the Blob looks paused. The play's `resume("manual")` then has no reason to lift, `owesFrame` is spent, and nothing is drawn.
- **Chromium headless, Playwright's default shell.** Its `navigator.gpu` has no adapter, so every Blob takes the fall. Mounted paused, then played: 0 frames in the 1.5 s after the play on `r3land2`, as on the base. The status reads `initializing:webgpu, initializing:webgpu, initializing:webgl2, ready:webgl2`. An init script that resolves the adapter to null reads the same in both engines (WebKit: 0 on both builds). The same page with WebGPU hidden draws 108 frames (above).
- **Unit cells.** On the fall the Blob-like surface draws 1 frame while paused and 0 after the play, on the stack and on the base. An Aurora-like surface, which has no pause of its own, paused before arm on the fall draws 27 frames in 30 while paused on both trees. That one is not this lane's change, but it has the same root.
- **Hosts.** A browser that exposes WebGPU with no adapter for its device (a blocklisted or unsupported GPU), a software rasteriser, headless Chromium, and a device acquire that times out. Nothing regresses, since the base freezes here too. But SITES says the Blob "plays when you play it, on WebGPU and WebGL2 alike". LANDING's 91 frames in WebKit and round 2's 100 in Chromium come from the path where the net is built at once, never from the fall.
- **Cure, at the root.** The substrate keeps the owner's pause and gives it to the net it builds on the fall. Trial (`tools/critic-r3/fall-cure.patch`: one flag set and cleared by the handle's `suspend("manual")` and `resume("manual")`, and `if (ownerPaused) webgl2.suspend("manual")` before the net's `arm()`; read on `c3-stack`, then reverted):
  - the fall cell reads 1 and 30;
  - the Aurora-like cell reads 1;
  - the webgpu, webgl, aurora and blob suites pass (34 files, 206 cells, `fallcure-suites.txt`).
  Add the fall cell to the row's tests, and read `mountPaused` in Chromium headless without `gl=1`.

### Should fix

- **S1. 127a: a seed and a harmony changed together send a stop the long way round the wheel.** Each stop takes the turn nearest the base colour's turn, so a stop whose own shorter arc runs against the base's turns the other way. Unit cells (`c3-cells.test.ts`, color's ramp through `deriveBlobPalette`; base turn, then each stop's travel against its own shorter arc):

  | change | base | stops' travel | own shorter arcs |
  | --- | --- | --- | --- |
  | `oklch(0.62 0.15 250)` analogous to `oklch(0.62 0.15 340)` tetradic | +90 | +114, +188, **+262**, −24 | +114, −172, −98, −24 |
  | the same seeds, analogous to triad | +90 | +114, +178, **+242**, −54 | +114, +178, −118, −54 |
  | `oklch(0.62 0.15 250)` triad to `oklch(0.62 0.15 200)` analogous | −46 | −74, −138, **−202**, +94 | −74, −138, +158, +94 |
  | `oklch(0.7 0.15 150)` analogous to `oklch(0.7 0.15 230)` complementary | +82 | +104, +28, −48, **+236** | +104, +28, −48, −124 |

  A 262° turn passes through hues that are in neither palette. Round 3's rule cures the tie (S3 of round 2) and makes this case. Cure: a stop takes the base's way only where its own turn is near the tie (within some tens of degrees of 180°), and otherwise its own shorter arc. Add these four cases to `blob-palette-ease.test.ts`. A harmony change alone is unaffected: the base's turn is then 0, and each stop keeps its own arc.
- **S2. 127a: a paused Blob's new colour lands in one frame.** `easePalette(paletteMs, reduced || held)` snaps on a held frame, and SITES states it ("A paused Blob ... shows the new colour at once"). On the base a paused Blob paints nothing until its play, and then lands the colour in one frame too, so nothing regresses. But the owner's law is that nothing changes at once, and color parks its hero with a pause on its software tier, so there every colour pick lands in one frame. The parts are in place: on a held frame, ease by the wall step and, while the palette is unsettled, ask for the next held frame through `scheduleWake`, as the pause's ease already does. The body does not move, since the time is held, and each wake is still one frame (209's contract). The same change takes away the 0.048 the held frame lands after a colour given during the pause's ease, which is the largest step in WebKit's `pauseColor` sequence.
- **S3. The record.** ROOT's 209 "Not run" says that when a WebGPU probe fails validation, "the park is then left in place, as before, since the substrate falls to WebGL2". A pipeline-validation error does not fall: `armAsync` reports the failure and rethrows (`err.kind !== "pipeline-validation"`). With K1 cured, SITES' "on WebGPU and WebGL2 alike" holds. Until then it does not.
- **S4. 127d ships no test.** Its cell drives the shipped pointer field and clock in the row's own sequence (above), so it can ship as a test of that sequence. Today a revert of the row's three lines turns nothing red.

Notes, no change asked:
- On a content-visibility reveal, `resize()` with no box now reuses the observer's last box. If the box changed while the subtree was skipped, the reveal's wake paints one frame on the old backing before the observer's own delivery corrects it. A born-skipped canvas has no observed box and measures, as before. The comment in `resume` ("re-measured by its own reveal listener") is accurate only in that sense.
- A paused Canvas2D surface paints twice on a resize: `resizeTo`'s static frame and 209's wake.
- The byte ratchet is exact (a growth and a shrink both fail `verify:package`, which release.yml runs and CI's `npm test` does not). Every row changes the bundle, so the release seat rebinds it at the next candidate, as LANDING says and as it did for rc.3 (`d515ec44b`).

### Rows, as this round reads them

| row | state |
| --- | --- |
| 121 | holds (its test typechecks) |
| 209 | holds on WebGPU, where the net is built at once, and on every return path; blocked by K1 (mounted `paused` on the fall) |
| 124 | holds over 209 |
| 127c | holds (K2 cured; under Reduce Motion the play does not jump, in both engines) |
| 127b | holds (no hold under Reduce Motion, in both engines) |
| 127a | holds (light, dark, both flips, Reduce Motion, both engines); S1, S2 |
| 127d | holds as a unit cell that drives the row's sequence; S4 |
| 126 | holds |
| 126b | holds |
| 122 | routed to BM-15, as LANDING says |
| 123, 125, 212, O-325 (b) | read as the seat placed them; not re-run |

### Not run by this round

- The GPU lane (Chrome for Testing on Metal). The WebGPU path's mounted-paused reading is the build seat's (182 frames) and this round's stubbed-device unit cell.
- The FourierField in a browser, and 126 and 124 in a browser. The build seat read those in both engines; this round read their code and suites.
- Real Safari and iPhone, a real tab switch, a real blocklisted GPU, and color's and atlas's own pages (consumers are read-only).
- WebKit queued at 05:16 behind another repo's WebKit run. This seat took its queued run down at 05:23, ran its Chromium cells (05:24 to 05:25), and queued WebKit again; it ran 05:38 to 05:39 (`seq.log`). No run was refused or stopped by the guard.
- Trees: `trees/c3-base` and `trees/c3-stack` (28 MB each) were deleted at 05:40 once their readings were taken, each logged in `DELETED.tsv`. The trial cure was reverted in `c3-stack` with `git -C` before the deletion. Earlier rounds' trees are not this seat's and were left.
