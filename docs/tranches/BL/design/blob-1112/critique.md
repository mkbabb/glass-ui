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
