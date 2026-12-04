# The Blob lane (B7): landing (round 5)

Every patch is in this folder, one per row (row 127 is four, and 127d's test is its own), source and tests only. Each applies with `git apply` from the repo root.

The heads read:
- release/11.2.0 at `49cc730ea`: round 4's head `f9115f69a` and one commit past it (`fix(scroll-progress-rim)`, four files, none of this lane's), with five of this lane's rows landed (below);
- release/11.1.2 at `7d760cd54` (11.1.4, latest on npm), bare and over the ports lane's 11.1.x order (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a).

The readings behind each state are in ROOT.md. `tools/r5/applycheck.sh` checks each patch on the three heads, alone and in the orders below, against a scratch index (`readings/r5/applycheck.txt`). `tools/r5/alone.sh` runs each row's own tests on the 11.2.0 head with only the rows it stacks on (`readings/r5/alone.txt`), and `tools/r5/t1112.sh` runs every row's tests and `npm run typecheck` on the 11.1.x head with the ports lane's order and all ten patches (`readings/r5/1112p-*.txt`).

## Landed

On release/11.2.0, one commit each, as their round 3 patches stood (each commit's diff equals its patch line for line):

| row | commit | patch |
| --- | --- | --- |
| 121 | `ac59cf4db` | `row-121.patch` |
| 127b | `c0583ccaf` | `row-127b.patch` |
| 127d | `6fc76cd5b` | `row-127d.patch` |
| 126 | `c6a73a157` | `row-126.patch` |
| 126b | `f9115f69a` | `row-126b.patch` |

Their patches are unchanged in this folder, for the 11.1.x patch.

## What round 5 changed

- **127a** (K1): a pause made while the colour is on its way asks for the next held frame itself, so a pause that parks the loop at once (a loop slower than 50 ms a frame, a hidden tab or an off-screen park, a field whose rate is still 0, color's resume-and-pause pair) still lands the colour. (S2): a slot settles within 0.002 of its colour on each OKLab axis (it was 1e-4), which cuts the held frames' tail (65 to 40 on a paused hero in Chromium headless) with the same largest step. A new test file, `blob-palette-pause.test.ts`, 3 cells on the real canvas lifecycle.
- **209, 124, 127c and 127d's test**: cut again over `49cc730ea` with no change; each patch is byte for byte round 4's.

## Where each fix goes

A fix lands in the next 11.2.0 candidate, and otherwise in 11.2.1; each also applies to 11.1.x. By the patch rule (RELEASE-TRAIN, "The patch rule"), every row below except 122 cures a fault and changes no default look and no public name: a colour or a motion that changes in one frame (P0, P0a), a blank or stale frame, a stopped clock, a lost pause, a forced layout in the input path. 127d's test changes no shipped code. 122 changes the look of every palette Blob, so it is a minor's.

- **11.2.0:** 209, 124, 127c, 127a and 127d's test, in the next candidate if they land before it is cut, else in 11.2.1 if 11.2.0 is final first.
- **An 11.1.x patch:** all nine fixes (the five landed and the four above) and 127d's test apply on `7d760cd54`, bare and over the ports lane's order. There the rows' 47 cells pass and `npm run typecheck` reports only the two lines the head reports too (`readings/r5/1112p-tests.txt`, `1112p-typecheck.txt`). Whether an 11.1.x patch is cut is the orchestrator's call (section 8, D12: 11.1.2 landings merge forward, never the reverse). 127c's ruling for 11.1.x stands as round 3 asked it: a fix under P0 and P0a, the same verdict as rows 30, 33, 182 and 183; what it changes there is timing (a Blob's, Aurora's or FourierField's pause comes to rest over 0.4 s where the loop's pace is 50 ms a frame or quicker; a Canvas2D pause stays immediate).
- **11.4.0, BM's parts minor:** 122, routed to BM-15 as a reading and a patch to weigh.

## For the orchestrator: the held frames on a slow device (the critic's S1)

127a eases a paused Blob's new colour over held frames, the body still. On a loop slower than 50 ms a frame that is a run of slow frames per change: with every frame held 80 ms, a pick on a paused hero draws 26 frames over about 4.5 s where the base draws one. color's parked hero on its software tier (83 ms of main thread a frame, by color's own measure) would draw about 25 long tasks per pick, about 2 s of main thread (an estimate from these readings), where color's code asks for one frame per register change. The count is set by the shared frame clock's cap (one 30 Hz frame a step), which this lane does not change. The two choices:
- **as built:** the colour eases on every tier, under the owner's motion law (nothing changes instantly), at the cost above;
- **127c's pace rule for the held frames:** on a loop slower than 50 ms a frame, a paused Blob lands a new colour on its next frame, as the base does and as 127c already parks a pause at once on such a loop. A small change in `blobSimulation.ts`, not built.

127a is ready to land as built either way; the second choice would be a follow-up on it.

**Ruled 2026-12-04 08:30: as built.** The colour eases on every tier, under the owner's law that nothing changes instantly; that law is what 127a is for, and the pace rule would leave color's software tier, its main case, landing a pick in one frame. SITES gives color the cost and asks whether its budget carries it; if it does not, the pace rule is the follow-up. SITES gives color the cost in its terms and asks whether its budget can carry it.

## The order

- **release/11.2.0:** 209, 124, 127c, 127a, then 127d's test. In this order every patch applies. Alone, every patch applies except 127c, which is cut over 209 and 124 in `createCanvasLifecycle.ts`. 124 applies alone but repaints a paused surface only with 209 under it. 127a applies alone but lands only after 209: its held frames paint through 209's paused paint, and without 209 color's pair rests 0.814 of the chord short, a 12-pick drag ends 0.592 short, and `blob-palette-pause.test.ts` fails 3 of 3. 127d's test applies alone and passes alone.
- **11.1.x (bare, or over the ports lane's order):** 121, 209, 124, 127c, 127b, 127a, 127d, 127d's test, 126, 126b, then 122 if BM-15 takes it. In this order every patch applies. Alone, every patch applies except 127c. 127d's test applies alone but is red without 127d under it. 209's `visibility.ts` hunk is cut over 127b's landed lines and still applies before 127b on 11.1.x.
- **Each row's own tests** pass on the 11.2.0 head with only the rows named in its "stacks with" column.

## The rows

| row | patch | release and state | stacks with |
| --- | --- | --- | --- |
| 209 | `row-209.patch` | **ready to land (a fix)**: the next 11.2.0 candidate, and an 11.1.x patch. Both engines: 30 colour moves on a parked hero read the canvas's layout 30 times on the base and 0 on the row, and a colour change alone lands. A change made while the tab is hidden is painted when it returns; a return with no change paints nothing. The WebGPU probe parks under its own reason (round 3). A Blob mounted `paused` and then played on the fall from WebGPU to WebGL2 draws again after the play in Chromium headless, on the GPU lane and in Playwright WebKit (0 on the base; round 4). Its tests: `pausedPaint` (4 cells, 3 red on the base) and four `useWebGPUCanvas` cells (the probe's, red on the base; the three fall cells, red on round 3). Unchanged since round 4 | First of the lifecycle rows. `createCanvasLifecycle.ts`, `visibility.ts`, `backingSize.ts` (shared by the Blob, Aurora, FourierField and Constellation), `useMetaballRenderer.ts`, `useWebGPUCanvas.ts`, `useGpuSubstrate.ts`, and comments in `webgpuCanvasTypes.ts` and `useWebGLCanvas.ts`. |
| 124 | `row-124.patch` | **ready to land (a fix)**: the next 11.2.0 candidate, and an 11.1.x patch. Both engines and SwiftShader: a parked hero is blank after a restore on the base and drawn again with one frame on the row; a restore while the tab is hidden is painted on the return (through 209). Its test: 1 frame after a restore (base 0). Unchanged since round 3 | Over 209. `createCanvasLifecycle.ts`. |
| 127c | `row-127c.patch` | **ready to land (a fix)**: the next 11.2.0 candidate; an 11.1.x patch by the ruling above. The field's time continues across parks and plays. A pause eases over 0.4 s where the loop's pace (the middle of its last three intervals) is 50 ms or quicker, and parks at once on a slower loop, on a Canvas2D surface, and under Reduce Motion. The play eases in from 0 (base: 141.7 px, 88 px, 28.5 px first frames). Its test: 8 cells, 5 red on the base. Unchanged since round 3 | Over 209 and 124 (cut over them). `createCanvasLifecycle.ts`, `useCanvas2D.ts` (one internal field in its hooks; its public `render(ctx, now)` is unchanged), `blobSimulation.ts`. |
| 127a | `row-127a.patch` | **ready to land (a fix)**: the next 11.2.0 candidate, and an 11.1.x patch; the held frames' cost on a slow device is the orchestrator's choice (above). A new colour and palette: the whole travel in one frame on the base; on the row, along the hue, with no frame below the end's chroma, at most 5 to 11 % of the path a frame. A token palette across a scheme flip eases. A seed and a harmony changed together send each stop its own shorter way, and a half-wheel swing turns the ramp as one (round 4). A paused Blob's new colour eases over held frames with the body still (round 4). Round 5 (K1): a pause that parks the loop at once lands the colour too. color's pair on a pick rests 0.004 to 0.009 of the chord from the colour in Chromium headless (light, dark, 80 ms frames), on the GPU lane and in WebKit (light, dark), where round 4 rested 0.834 to 0.838 short; a pause on an 80 ms loop and a pause in a hidden tab rest where the base does in both engines (round 4: 0.666 to 0.734 short). Round 5 (S2): the settle line at 0.002 cuts a paused hero's held frames from 65 to 40 with the same largest step, a fifth of the path. A change of stop count still lands in one frame (stated). Lands in one frame under Reduce Motion, as on the base (routed to B11). Nothing public changes. Its tests: `blob-palette-ease.test.ts` (7 cells), `blob-palette-pause.test.ts` (3 new, red on round 4 and on the base) and `blob-surface.test.ts`'s 4 | Over 209 for a paused Blob's held frames and for its tests; applies alone. `blobSimulation.ts` (127c edits it too, a line apart), both upload legs, `constants.ts`, `blob-surface.test.ts`, the two palette test files. |
| 127d (its test) | `row-127d-test.patch` | **ready to land (a test)**: the next 11.2.0 candidate, over the landed `6fc76cd5b`; on 11.1.x after 127d. `fourier-enter.test.ts` drives the shipped `useFourierField` through its own pointer listeners and frame callback: 2 cells, green on the landed head, both red with 127d's lines reverted (the clock stops at 0 on a left entry, and lurches to 8.6 times its rest on a right one). No shipped code. Unchanged since round 4 | Over 127d. A new test file; touches nothing else. |
| 122 | `row-122.patch` | **routed to BM-15 (11.4.0).** It centres the colour noise that spreads every palette Blob's stops (`FBM3_SPAN`, derived from `FBM_GAIN`), so the core's hue comes onto the seed (h150: 141.7° to 147.4°; h328: 320.8° to 326.5°). It changes the look of every palette Blob, glass's defaults included, and color's chroma predicate fails either way. Unchanged | Alone. `metaball-noise.wgsl.ts`, `watercolor-edges.glsl.ts`, `metaball.frag.ts`, `metaball.wgsl.ts`. |

## Read, no patch

| row | state | where it goes |
| --- | --- | --- |
| 123 | read: the residual is the wrapper's 0.45 s hover shadow lift (70,000 px differ, 0 canvas draws), not the canvas. A parked hero's repaint leaves 0 px of difference on base and row | color's hover witness, which can take its first shot after the shadow settles (SITES). |
| 125 | read: not reproduced on glass's page in either engine (the drag's largest step 1 px on the base, 0.6 px on the stack) | color's WebKit witness, whose screenshot mask keys on the corner's colour while the drag recolours the ground behind (SITES). |
| 212 | read: the Tools wordmark's ink is color's own (`Dock.vue:194-201`), cured on its side | Closed as color's. |
| O-325 (b) | closed on both heads by 429cae999 and 97d86a66d | Nothing owed. |

## Files shared with other lanes

- **dock-rail, sheet-rows, slider, surfaces, atlas-rows and the other lanes:** none. This round read the `+++` paths of the 52 patches the other lanes wrote in its last 200 minutes against this lane's files; none is shared.
- **Ports, 52a:** edits `createCanvasLifecycle.ts`, `visibility.ts`, `viz-reveal.css`, and a comment block in `useGpuSubstrate.ts` (on 11.2.0 as `5239d467e`; the 11.1.x order this lane reads takes its first three files). 209's substrate hunks sit about 120 lines below that comment and apply on both sides of it.
- **The lifecycle's other users:** Aurora, the FourierField and Constellation run on `createCanvasLifecycle.ts`; Constellation draws through `useCanvas2D`; the Aurora and the FourierField go through `useGpuSubstrate.ts`. Their suites pass on the cure. An Aurora paused or parked off screen before its fall to WebGL2 stays so (209). Round 5's change is the Blob's own simulation, which no other surface uses.

## Checks on the cure

- `npm run typecheck` (both configs, as ci.yml, release.yml and `prepublishOnly` run it): on the 11.2.0 stack and on the 11.1.x head over the ports lane's order with all ten patches, only the two `FourierField.smoke.test.ts` lines (`@mkbabb/glass-ui/fourier-math`, unresolved without a built `dist/` here), which each head reports too (`readings/r5/typecheck-r5land.txt`, `1112p-typecheck.txt`).
- The lane's suites (`tools/suites.sh`, `readings/r5/suites-r5{base,land}.txt`): the stack passes 877 cells; the 9 that fail fail on the base too, test for test, each bound to a built `dist/`.
- The whole vitest suite, `--maxWorkers=2` (`tools/r5/full.sh` on `trees/r5work`, which holds no page build; `readings/r5/full-{base,cure}.txt`): the head passes 2,721 and fails 39; with the five patches it passes 2,750 (the 29 cells they add) and fails the same 39, test for test, all bound to a built `dist/`, the docs or the build, as in round 4.
- Each row's own tests alone (`readings/r5/alone.txt`: 209 17 cells, 124 1, 127c 8, 127a 14 over 209, 127d's test 2, and the five together 42), and the red reads on round 4's rows and on the base (`readings/r5/unit-pause-{r4,base}.txt`).

## Not run

- The bundle ratchet. The rows add code (209, 127a, 127c most), so the release seat's `npm pack` after its build measures them and rebinds the ratchet, as each candidate does.
- Real Safari and iPhone. Playwright WebKit stands in for WebKit and draws only the WebGL2 path.
- color's own pages and its software renderer (consumers are read-only here). Its witnesses are read in place, and their cells are reproduced on glass's page; the software tier's frame is stood in for by an 80 ms hold in every frame.
- The FourierField in a browser (it needs WebGPU).
- A dev server. No tree served a Vite dev server, so none needed its own cacheDir. The pages are static builds (`tools/r3/build.sh`), served per run by `tools/serve.mjs` and stopped with it.
