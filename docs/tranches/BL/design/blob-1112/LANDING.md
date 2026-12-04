# The Blob lane (B7): landing (round 3)

Every patch is in this folder, one per row (row 127 is four), source and tests only. Each applies with `git apply` from the repo root.

The heads read:
- release/11.2.0 at `b3939cbb8` (rc.3 at `d515ec44b` and 32 commits since; no rc.4 tag yet);
- release/11.1.2 at `7d760cd54` (11.1.4, latest on npm), bare and over the ports lane's 11.1.x order (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a).

The readings behind each state are in ROOT.md. `tools/r3/applycheck.sh` checks each patch on the three heads, alone and in the order below, against a scratch index (`readings/r3/applycheck.txt`). `tools/r3/alone.sh` runs each row's own tests on the 11.2.0 head with only the rows it stacks on (`readings/r3/alone.txt`).

Round 3 changed five rows: 121 and 126b (their tests' types, K1), 209 (the WebGPU probe's own park, K3), 127c (the loop's pace, K2) and 127a (the held-frame snap, the wall-clock step and the shared turn, S2 and S3). 124, 127b, 127d, 126 and 122 are as round 2 left them, rebased onto `b3939cbb8` with no change.

## Where each fix goes

A fix lands in rc.4 or a later 11.2.0 candidate, and otherwise in 11.2.1; each fix says whether it also rides an 11.1.x patch. By the patch rule (RELEASE-TRAIN, "The patch rule"), every row below except 122 cures a fault and changes no default look and no public name: a colour or a motion that changes in one frame (P0, P0a), a blank or stale frame, a stopped clock, a lost pause, a forced layout in the input path. 122 changes the look of every palette Blob, so it is a minor's.

- **11.2.0:** 121, 209, 124, 127c, 127b, 127a, 127d, 126 and 126b, in rc.4 if they land before it is cut, else in the next candidate; in 11.2.1 if 11.2.0 is final first.
- **An 11.1.x patch:** the same nine apply on `7d760cd54`, bare and over the ports lane's order. There, `npm run typecheck` reports only the two lines the base reports too, and the rows' 33 cells pass (`trees/r3-1112p`). Each may ride one. Whether an 11.1.x patch is cut at all is the orchestrator's call (section 8, D12: 11.1.2 landings merge forward, never the reverse). If one is cut, this lane's rows land there first and merge forward. The lane's files have no commits on either branch since their merge base other than 52a: `5239d467e` on 11.2.0, comments only in `createCanvasLifecycle.ts` and `visibility.ts`, and the bloom's easing in `viz-reveal.css`. Every patch applies over it.
- **127c on 11.1.x, the ruling asked for.** 127c is a fix under P0 and P0a, the same verdict as rows 30, 33, 182 and 183 ("fades and clocks replace cuts", RELEASE-TRAIN's patch table). The base restarts every field at 1 s on each return and stops it dead on each pause, and its play's first frame jumps (141.7 px in Chromium on the GPU lane, 88 px in WebKit, 28.5 px under Reduce Motion). So it may ride 11.1.x. What it changes there is timing: every Blob's, Aurora's and FourierField's pause comes to rest over 0.4 s where the loop's pace is 50 ms a frame or quicker (20 Hz or faster, the middle of its last three frames), and a Canvas2D pause stays immediate. The orchestrator owns the 11.1.x line: it rides the 11.1.x patch if one is cut, and otherwise reaches 11.1.x sites with 11.2.0.
- **11.4.0, BM's parts minor:** 122, routed to BM-15 as a reading and a patch to weigh.

## The order

All three heads take the same order: 121, 209, 124, 127c, 127b, 127a, 127d, 126, 126b, 122.
- **In order:** every patch applies on all three heads.
- **Alone:** every patch applies alone on all three heads except 127c, which is cut over 209 and 124 in `createCanvasLifecycle.ts`. 124 applies alone but repaints a paused surface only with 209 under it. 127a applies alone and its tests pass alone, but a paused Blob's new colour lands on 209's held frame, so land it over 209 (ROOT, round 3).
- **Each row's own tests** pass on the 11.2.0 head with only the rows named in its "stacks with" column.

## The rows

| row | patch | release and state | stacks with |
| --- | --- | --- | --- |
| 121 | `row-121.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. The math film: 26 starts and 26 ends jumping on the base, none on the row. The 30 s browser film in Chromium on the GPU lane: the base jumps at the beat's start and end (9.6 px centroid, 31.9 px edge), the row draws neither, and WebKit agrees. Its test: the largest step under 3 px at 180 px (base 74.3 px and 104.9 px). Round 3: the test reads `s.fissioning === true`, so `npm run typecheck` passes it (K1) | Alone. `useBlobSatellites.ts` (126b edits the same file, in another function), `easing.ts`. |
| 209 | `row-209.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. Both engines: 30 colour moves on a parked hero read the canvas's layout 30 times on the base and 0 on the row, and a colour change alone lands with one frame. A change made while the tab is hidden is painted when it returns, and a return with no change paints nothing. Round 3 (K3): the WebGPU probe parks under its own internal reason, so a Blob mounted `paused` and then played draws 182 frames in 1.5 s on the GPU lane (WebGPU; base and round 2: 0), and 91 in WebKit's WebGL2 path (base 0). Its tests: `pausedPaint` (4 cells, 3 red on the base) and one `useWebGPUCanvas` cell (red on the base and on round 2) | First of the lifecycle rows. `createCanvasLifecycle.ts`, `visibility.ts`, `backingSize.ts` (shared by the Blob, Aurora, FourierField and Constellation), `useMetaballRenderer.ts`, `useWebGPUCanvas.ts`, and comments in `webgpuCanvasTypes.ts` and `useWebGLCanvas.ts`. |
| 124 | `row-124.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. Both engines and SwiftShader: a parked hero is blank after a restore on the base and drawn again with one frame on the row; a restore while the tab is hidden is painted on the return (through 209). Its test: 1 frame after a restore (base 0) | Over 209. `createCanvasLifecycle.ts`. |
| 127c | `row-127c.patch` | **ready to land (a fix)**: rc.4; an 11.1.x patch by the ruling above. The field's time continues across parks and plays. A pause eases over 0.4 s where the loop's pace is 50 ms or quicker (GPU lane: 49 frames to 403 ms), and parks at once on a slower loop, on a Canvas2D surface, and under Reduce Motion. Round 3 (K2): the pace is the middle of the last three intervals, so a 30 Hz loop's jitter and one late frame at 60 or 120 Hz no longer stop it dead (13, 24 and 40 frames, round 2: 0), and one quick frame on an 83 ms loop does not start an ease. The play eases in from 0 (base: 141.7 px, 88 px, 28.5 px first frames). Its test: 8 cells, 5 red on the base and 3 on round 2 | Over 209 and 124 (cut over them). `createCanvasLifecycle.ts`, `useCanvas2D.ts` (one internal field in its hooks; its public `render(ctx, now)` is unchanged), `blobSimulation.ts`. |
| 127b | `row-127b.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. The canvas's first frame with the bloom armed: opacity 1 on the base in WebKit (both paths) and on Chromium's WebGL2 path, held at 0 on the row in every cell. Its test: the hold before the first frame (red on the base), none under reduced motion | Alone. `visibility.ts` (209 edits it too; it applies alone and in the order above), `viz-reveal.css`. |
| 127a | `row-127a.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. A new colour and palette: the whole travel in one frame on the base; on the row, along the hue, with no frame below the end's chroma, at most 5 to 11 % of the path a frame (GPU lane, round 3: 0.025 of 0.381). A token palette across a scheme flip eases. Round 3 (S2, S3): the stops turn the base colour's way, and a colour changed during a pause's ease moves at most 0.024 a frame while the body moves and lands its last 0.050 of 0.256 on the held frame (round 2: 0.256 in one frame; WebKit: 0.045 a frame and 0.046 on the held frame). A change of stop count still lands in one frame (S1, stated). Lands in one frame under Reduce Motion, as on the base. Nothing public changes. Its test: 5 cells, 4 red on the base and 2 on round 2 | Over 209 for a paused Blob (its held frame lands the colour); applies alone. `blobSimulation.ts` (127c edits it too, a line apart; it applies alone and in the order above), both upload legs, `constants.ts`, `blob-surface.test.ts`. |
| 127d | `row-127d.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. The FourierField's clock on pointer enter: 13 to 15 stopped frames, or a lurch to 8x its rate, on the base; none on the row (a unit cell driving the shipped pointer field and clock; the field itself needs WebGPU and was not run in a browser). Ships no test | Alone. `useFourierField.ts`. M-21 (FourierField's cannot-paint event, moved to the next minor) will edit the same file after it. |
| 126 | `row-126.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. Both engines: a fresh config object with a larger body and two satellites leaves the base's body as it was, and redraws the row's at the new size on the same canvas. No public signature changes. Ships no test (its witness needs the GPU canvas) | Alone. `Blob.vue`. A geometry change cuts in one frame; its tween is routed to 11.3.0 (T-17). |
| 126b | `row-126b.patch` | **ready to land (a fix)**: rc.4, and an 11.1.x patch. Lowering the satellite count while the cut satellite is mid-split leaves the split token stranded on the base (0 splits for the rest of the Blob's life); the row hands it back. Its test: at least one split after the cut (base 0). Round 3: the test reads `s.fissioning === true`, so `npm run typecheck` passes it (K1) | Alone. `useBlobSatellites.ts` (121 edits another function; it applies alone and in the order above). |
| 122 | `row-122.patch` | **routed to BM-15 (11.4.0).** It centres the colour noise that spreads every palette Blob's stops (`FBM3_SPAN`, derived from `FBM_GAIN`), so the core's hue comes onto the seed (h150: 141.7° to 147.4°; h328: 320.8° to 326.5°) and the lightest stop is reached. It changes the look of every palette Blob, glass's defaults included, and color's chroma predicate fails either way. BM-15's design of the body weighs it | Alone. `metaball-noise.wgsl.ts`, `watercolor-edges.glsl.ts`, `metaball.frag.ts`, `metaball.wgsl.ts`. |

## Read, no patch

| row | state | where it goes |
| --- | --- | --- |
| 123 | read: the residual is the wrapper's 0.45 s hover shadow lift (70,000 px differ, 0 canvas draws), not the canvas. A parked hero's repaint leaves 0 px of difference on base and row | color's hover witness, which can take its first shot after the shadow settles (SITES). |
| 125 | read: not reproduced on glass's page in either engine (the drag's largest step 1 px on the base, 0.6 px on the stack) | color's WebKit witness, whose screenshot mask keys on the corner's colour while the drag recolours the ground behind (SITES). |
| 212 | read: the Tools wordmark's ink is color's own (`Dock.vue:194-201`), cured on its side | Closed as color's. |
| O-325 (b) | closed on both heads by 429cae999 and 97d86a66d | Nothing owed. |

## Files shared with other lanes

- **dock-rail, sheet-rows, slider and surfaces:** none known. Round 2's critic read every `+++` path of their patches against this lane's; round 3 adds `useWebGPUCanvas.ts`, `webgpuCanvasTypes.ts`, `useWebGLCanvas.ts` and `useWebGPUCanvas.test.ts`, which none of the five commits since round 2's base touches.
- **Ports, 52a:** edits `createCanvasLifecycle.ts`, `visibility.ts` and `viz-reveal.css`. It is on 11.2.0 as `5239d467e` and in the ports lane's 11.1.x order. Every patch here applies over it.
- **The lifecycle's other users:** Aurora, the FourierField and Constellation run on `createCanvasLifecycle.ts`; Constellation draws through `useCanvas2D`. Their suites pass on the cure. The Aurora's reveal bloom is off by default, so 127b reaches only the Blob, the FourierField and an Aurora that opts in. The probe's new reason is internal to the lifecycle; the Aurora's, the substrates' and `useCanvas2D`'s reason types are unchanged.

## Checks on the cure

- `npm run typecheck` (both configs, as ci.yml, release.yml and `prepublishOnly` run it): on the stack and on release/11.1.2's head over the ports lane's order with the ten rows, only the two `FourierField.smoke.test.ts` lines (`@mkbabb/glass-ui/fourier-math`, unresolved without a built `dist/` here), which the base reports too. Round 2's rows added two TS2322 lines; round 3's add none.
- The whole vitest suite, `--maxWorkers=2`: base 2,714 passed and 39 failed; stack 2,738 passed (the 24 cells the rows ship) and the same 39 failed, test for test.
- Each row's own tests alone (`readings/r3/alone.txt`), and the red reads on the base and on round 2 (`readings/r3/red-*.txt`).

## Not run

- The bundle ratchet. The rows add code (209, 127a, 127c most), so the release seat's `npm pack` after its build measures them and rebinds the ratchet, as each candidate does.
- Real Safari and iPhone. Playwright WebKit stands in for WebKit, and draws only the WebGL2 path, so the probe's park was read in Chromium.
- color's own pages (consumers are read-only here). Its witnesses are read in place, and their cells are reproduced on glass's page.
- The FourierField in a browser.
- A dev server. No tree served a Vite dev server, so none needed its own cacheDir. The pages are static builds (`tools/r3/build.sh`), served per run by `tools/serve.mjs` and stopped with it.
