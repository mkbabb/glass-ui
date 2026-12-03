# The Blob lane (B7), round 1: ROOT

Build seat, round 1 (claude-opus-5-5), 2026-12-03 from 13:35. Base: a git archive of release/11.2.0 at `88bb811f3` (read with `git -C ~/Programming/.glass-release-1120 log`), excluding docs/, in `trees/base`, its own git root. `src/components/blob` has not changed since v11.1.0 on this base, and neither has `composables/glass/webgl/createCanvasLifecycle.ts` or `visibility.ts`.

The harness is in `tools/`: `mktree.sh` (the tree), `build.sh` and `app/` (a page that mounts one Blob per load: glass's defaults or color's hero register, with every drawn frame read off the canvas), `run.sh` and `serve.mjs` (a static server per guarded run), `film.mjs` (the film), `analyze-film.mjs`, and `sim.sh` with `sim/blob-sim.test.ts` (the math film: the shipped satellite system and mood arc driven at 60 Hz in vitest). Readings are in `readings/`.

"color's hero values" are the register value.js's `demo/picker/visual/HeroBlob.vue` builds on its origin/master (`b447e4304`): body 0.29, orbit 0.40, satellites 0.15, eccentricity 0.03, four satellites, fission amplitude 0.8 (`:186`), `morphT` 0.3 of the app's (`:196`, `:266`), no contact shadow, and the membrane's edge noise at 0.7 of its reach, 0.6 of its speed and the warp at 0.7 (`:203`). BM-15's text quotes the earlier register (body 0.27, orbit 0.39, satellites 0.12); color has since moved to the values above, which are what the film uses. The hero's footprint is `--blob-fp`, about 180 px at 1440 (`demo/picker/seat.css:57`); every px figure below is at a 180 px Blob.

---

## Row 121: the hero Blob's jitter (O-438 (1)), read first

### What was filmed

The Blob at rest, nothing over it, at 1440 x 900 and DPR 2, light, from mount:
- Chromium on the GPU lane: full Chrome for Testing 149 (channel `chromium`) with ANGLE on Metal, renderer "ANGLE Metal Renderer: Apple M5 Max"; the Blob ran its WebGPU path (`engine: webgpu, adapter: apple · metal-3`), 120 Hz.
- Playwright WebKit 2311: the WebGL2 path, renderer "Apple GPU", about 100 Hz.
- On glass's defaults and on color's hero values, 20 s each (`readings/film-base-*.json`), then 60 s each (`readings/film60-base-*.json`).

Every drawn frame (the canvas's `glass-field-paint` event) is drawn into a 2D canvas at one sample per CSS px and read for the goo's alpha-weighted centroid, its covered area, and its edge on 90 rays from the canvas centre (`tools/app/Page.vue`, `sampler`).

The math film (`readings/sim-base.json`) drives the shipped `useBlobSatellites` and `useBlobMood` on the same configs and seeds at 60 Hz for 600 s, as `blobSimulation.resolveFrame` drives them at rest, and records every frame where a satellite's centre moves more than 2 px.

### The readings

| cell | frames | centroid step per frame (px) | area step (%) | steps over the line |
| --- | --- | --- | --- | --- |
| defaults, Chromium GPU, 20 s | 2390 at 8.3 ms | median 0, p99 0.01, max 0.01 | max 0.13 | 0 |
| defaults, WebKit, 20 s | 1960 at 10 ms | median 0, p99 0.01, max 0.01 | max 0.15 | 0 |
| hero, Chromium GPU, 20 s | 2401 at 8.3 ms | median 0.01, p99 0.04, **max 1.32** | **max 1.39** | 1, at 19.91 s |
| hero, WebKit, 20 s | 1960 at 10 ms | median 0.02, p99 0.05, **max 1.71** | **max 2.07** | 1, at 19.93 s |

No frame was skipped and the loop never parked in either engine (no interval over 18 ms). Between its steps the hero's motion is smooth: its median centroid step is a hundredth of a pixel. The one step is a single frame where a satellite's lobe leaves the edge (30 px on the rays it crossed) and the goo loses 1.4 to 2.1 % of its area.

The math film puts that frame at 19,933 ms on the same seed, and names it:

| config, seed | satellite step per frame (px) | jumps over 2 px in 600 s |
| --- | --- | --- |
| defaults, the page's colour | median 0.07, p99.9 0.48, max 0.62 | none |
| hero, the page's colour | median 0.13, p99.9 1.54, **max 74.3** | 26 beat starts, 26 beat ends |
| hero, `#3a7bd5` | median 0.13, p99.9 1.46, **max 78.0** | 18 beat starts, 17 beat ends |

Every jump is a fission beat's first or last frame, and nothing else jumps:
- **The beat's first frame.** The satellite leaves its orbit radius (0.29 to 0.44) for 0.18 in one frame, inside the body's 0.29 skin, so its lobe vanishes into the body: 22 to 47 px. Its radius also drops to 0.78 of itself in the same frame.
- **The beat's last frame.** The satellite leaves the 0.40 apex for its orbit in one frame, 18° to 71° back along it: 22 to 78 px.
- One beat starts about every 23 s on the first seed and every 35 s on the second, each with its pair of jumps.

The intended motion moves a satellite at most 1.5 px a frame (p99.9). The jumps are 15 to 50 times that.

### The source

The jitter is the fission beat's two ends: a fault, in `src/components/blob/composables/useBlobSatellites.ts`. The wobble is not the source, and neither is the noise.
- **The start.** The beat's reach is `FISSION_REACH_MIN + span * fissionSnap(ft)` (`:326-328`). `fissionSnap(0)` is 0 (`easing.ts:45-51`), so the first frame sits at the 0.18 periapsis wherever the satellite was. The curve was drawn for a bead that buds out of the body, but the beat is entered from the orbit (`:153-186`). The scale `lerp(0.78, 1, reachT)` (`:340`) steps the same way.
- **The end.** The orbit's clock restarts at the beat's end (`s.timeOrigin = now`, `:212`) without moving `phaseOffset`, so the angle swept during the 5.2 s beat is dropped and the bead lands back where the beat began.
- **A second step at the start.** The entry also restarts the clock (`:181`), so the wobble and drift terms of `orbitPos` (`satelliteKinematics.ts:81-97`, functions of `now - timeOrigin`) jump to their phase at 0. That turns the beat's direction by up to 21° in one frame.

The jitter reaches only a Blob with `surface.fissionAmp` above 0. Glass's default is 0, which is why the defaults read clean; color's hero arms 0.8, the only site that does (value.js `HeroBlob.vue:186`; no other site's ref mounts the Blob).

A second fault of the same kind was found while reading the clock, and is cured with the first (see "The cure"): the orbit's angle is `angularSpeed * orbitSpeedScale * (now - timeOrigin) + phaseOffset` (`satelliteKinematics.ts:85`), so a mood change, which moves `orbitSpeedScale` (0.58 sleepy to 2.2 excited), rescales the whole angle swept since the orbit began. Each satellite then swings around its orbit while the mood eases, backwards when the mood calms. At rest this happens once, as the mood eases from idle to sleepy at 6 s; on color it happens on every hover (curious), scrub (excited) and save (happy).

### What goes where

- **11.2.0 (rc.4 or a later candidate) as a fix:** the beat enters from where the satellite is drawn and leaves onto its orbit's own blend; the orbit's clock is never restarted by the beat; a mood change keeps the angle where it is. One patch, `row-121.patch`. It changes no default and no public name. It also applies to release/11.1.2's head (the Blob is the same file there), so it can ride an 11.1.x patch.
- **BM-15 (the parts minor):** the fuller body, the larger satellites and the calmer motion stay a design default, as placed. With the fault gone, what remains of "jittery" on color is the designed motion: the fission beat itself (its 1.2 s snap out past the skin, about every 23 to 35 s at rest), the wobble and the drift. BM-15's design weighs the fission amplitude against the owner's order of 9 November.

### Not run

- A real Safari or iPhone film. Playwright WebKit 2311 stands in for WebKit.
- The film at 390, and in dark. The jitter is geometry, the same at any width and scheme; the cure's witness runs at 1440 in light.
- color's page itself. The film mounts color's register on glass's page; color's ink floor on its palette is left out, since it changes colour, not motion.
