# The 11.3.0 marks and depth lane (T-17): round 3, on 11.2.2

Built by the build seat, round 3 (claude-opus-5-5), 2026-12-08. 11.3.0 lands over 11.2.2, so the rows now sit on release/11.2.2 as it stands, `afc09b646` (one commit past `60c5e9a48`; v11.2.2 is not tagged yet). The tree is `trees/r1`, reused. Its tag `stack1122` (`36426e7`) is a git archive of that commit without `docs/`, checked equal to the release's tree outside `docs/` path by path (1,716 paths). `tools/r3/stack.sh` makes it, and `tools/r3/carry.sh` carried each row from the v11.2.1 stack three-way. Each carried row's changed lines are identical to round 2's (checked row by row, CHANGELOG and boot-graph aside). Round 2's heads are kept as `r2/<row>`, and round 2's rows carried to 11.2.2 unchanged as `r3c`, the control for this round's witnesses.

Every row is a branch and a patch in `rows/` against its parent. `row-O375-L1` now stacks on `row-O375-L3`: Constellation's `settling` reaches the loop through the hook L3 adds. `cure.patch` is `stack1122` to the merged cure (`cure`, `0aac78b`): 58 files, +3636 −135, sha256 `9503d6faf4ab487ff9674fb61b5ddef8df832de3aa9741d908c744531d8c025f`. On a scratch index it applies to release/11.2.2 in the main checkout. Over `stack1122` it reproduces the cure's tree exactly (`b410e80`), and each row patch applies on its parent and gives that row's tree (`readings/r3/apply-check.txt`). The cure's CHANGELOG has one `## 11.3.0 — unreleased` section with every row's entry, and `CHANGELOG-11.3.0.md` holds the same entries alone (regenerated from the cure). Each row patch carries its own copy of the section's header, so take `cure.patch` to land the rows together. `tools/r3/cure.sh` rebuilds the cure and every patch from the branches.

## The critic's four blocking items

| Item | Cause and cure | Row | Witness: red on round 2's code, green on the cure |
|---|---|---|---|
| 1. The cure was not stacked on 11.2.2, and over it boot-graph was red at 11.2.2's 503 KiB | The rows are carried to release/11.2.2 (above). Measured there on fresh demo builds (`readings/r3/eager-*.txt`, by the gate's own count): 11.2.2 reads 514,041 B and the cure 516,046 B, 57 + 1 files each. The cure is 974 B over 503 KiB, and the growth is the critic's: +2,005 B, +383 in the entry and +1,622 in `routeTransition`, both preload lists. The ceiling goes 503 → 505 KiB (517,120 B) in the demo row's commit, with the reason in the gate's comment, after 11.2.2's own entry. The API lane's `cure.patch` built over this cure on 11.2.2 (`both1122`) reads 516,787 B, so 505 KiB holds both lanes with 333 B to spare | B19 demo | boot-graph on the cure's demo build: 14 of 14 at 505 KiB (`boot-graph-cure-505.txt`, on `r3w`, which differs from the cure only in that comment); at 503 KiB, 516,046 against 515,072, red (`boot-graph-cure-at-503.txt`); 11.2.2's own build passes 14 of 14 (`boot-graph-stack.txt`). The full suite runs it on the cure's own build (below) |
| 2. A pause that lands while a change is easing halts the change | In `createCanvasLifecycle`, a loop that parks under a manual pause while `hooks.settling()` is true now hands the change to `paintPaused`, whose held frames draw until it lands (`parkHolding`). That covers `tick`'s park, an eased pause whose rate has reached 0, and `suspend` parking a wall-clock loop at once. A paused surface that comes back from off screen also draws on a change it had not landed. `useCanvas2D`'s `setup` may now return `settling`, which it forwards, and Constellation passes one that is true while any of its eases is unlanded. Constellation's own `requestAnimationFrame` wake chain is gone: the loop owns the held frames. `settling` moved onto the public `AuroraInstance`, where the Aurora README shows it | O-375 L3 (the loop, Aurora's type), O-375 L1 (`useCanvas2D`, Constellation) | `settlingPaint.test.ts`, 4 new: a wall-clock field, an eased pause and reduced motion, each with a change and then a pause, and a paused surface back from off screen. `Constellation.lifecycle.test.ts` (new, on the real `useCanvas2D` and lifecycle): a pause during a count fade draws on in held frames, lands at full ink, then parks. `Constellation.live.test.ts`: the field reports `settling` through a pause. All red on `r3c`, green on the cure. Browser: below |
| 3. Constellation's `link` and `opacityCeiling` changed in one frame, or never | Both now ease like the count fade's presence: the drawn value closes `1 − exp(−dt/τ)` of the gap each frame on the wall clock (τ 120 ms, 30 ms under reduced motion), lands within 0.5 px or 0.01, and keeps the field `settling` until it does. A watch on both wakes a parked or held loop. Edges and the pointer web read the drawn link; the ink reads the drawn ceiling | O-375 L1 | `Constellation.live.test.ts`, 3 new: with motion, under reduced motion and while paused, the change wakes the loop, keeps it settling, arrives, and no frame takes more than 0.3 of it (0.6 under reduced motion). `Constellation.lifecycle.test.ts`: a new link paints over frames under reduced motion and while paused, then the loop parks. Red on `r3c`, green on the cure. Browser: below |
| 4. An id in a source comment ("(P6)") | Dropped; the comment now says each way settles in about 150 ms. No added `src/` line in `cure.patch` matches an id pattern (O-, W-B., bj-f, RU-, P0 to P9, LF-, M-, T-, letter-number ids) | O-375 L1 | the scan |

### The critic's notes

- **Constellation's browser witness:** below, in both engines, light and dark, with and without Reduce Motion, on the stack, on `r3c` and on the cure.
- **`settling` in the Aurora README:** `AuroraInstance` carries `readonly settling` now (row L3), and `AuroraRuntime` inherits it. The CHANGELOG says `AuroraInstance`.
- **`--depth-figure`:** the depth entry in the CHANGELOG names it ("the figure at their end, `--depth-figure` wide, a fifth of the scene unless set").
- **`.mark-clear` and an ancestor's offset:** the TextMark README says `.mark-clear` sets its own `--mark-offset` on the mark, so a clear seat's offset is set on the mark itself.
- **The front page:** the title scene's full height is the owner's default 2 (the landing takes the Blob title). The landing's heading carries no `data-route-label` on purpose, as its source comment says: a view-transition name would make it a stacking context, and both words would land on one side of the Blob. So a route's title morph back to the front page has no source; the morph out of every other page is unchanged. The Blob's cost is in round 2's table below.
- **The reduced fade's length:** the CHANGELOG, the README and the source now say each way takes about 150 ms (the critic read 150 ms in Chromium and 166 ms in WebKit).
- **G-INK's one row:** recorded, not cured (below).

## The rows

| Row | State | Stack | Patch | sha256 | Witness: red on the stack, green on the cure |
|---|---|---|---|---|---|
| W-B.16 TextMark (bj-f34 to bj-f40, O-251, O-265) | built | on the stack | `rows/row-B16-textmark.patch` | `8fa3908c147752fe…` | unit: `text-mark.test.ts`, 10 tests; the file cannot load on the stack (no component). Browser: `text-mark-draw.browser.test.ts`, 3 tests, and W-B.16's cells (round 2, below) |
| W-B.19 the depth sheet | built | on the stack | `rows/row-B19-depth.patch` | `9c53204a62609b4f…` | unit: `tests/styles/depth.test.ts`, 12 tests; the file cannot load on the stack (no sheet). Browser: W-B.19's gates (round 2, below) |
| W-B.19 the demo | built | on row-B19-depth | `rows/row-B19-demo.patch` | `22c37967e5dadc8d…` | boot-graph at 505 KiB on 11.2.2 (item 1); `tests/demo/landing.test.ts` and `skip-link.a11y.test.ts` follow the new heading; the landing and `/compositions/depth` in both engines (round 2, below) |
| O-388 (e) a scroller's own progress | built | on the stack | `rows/row-O388e.patch` | `f5ff09b96f195326…` | unit: `useScrollProgress.test.ts`, 4 tests, all red on the stack |
| O-375 L3 Aurora, Blob and FourierField take a change over frames | built | on the stack | `rows/row-O375-L3.patch` | `7a1badc8e28fba90…` | unit: 22 tests in 5 files: 4 of them new this round (`settlingPaint.test.ts`), red on `r3c`; on the stack 18 are red and `configEase.test.ts` (4) cannot load. Browser: the change probe (round 2, below) and Constellation's cells (below), which run the same loop |
| O-375 L1 Constellation: live props, pause and resume | built | on row-O375-L3 | `rows/row-O375-L1.patch` | `196d9241a381e980…` | unit: `Constellation.live.test.ts` 11 and `Constellation.lifecycle.test.ts` 3; 7 of them new this round, red on `r3c`. On the stack 13 are red and one passes (a well turned off and on again: there the prop is read once and the well never leaves). Browser: below |
| G-C1-5 the note on a zeroed floating blur | built (wording) | on the stack | `rows/row-GC15.patch` | `1a9f8d8ae6e10b14…` | none: a CHANGELOG note, read in the browser by round 1's critic |

Together (`readings/r3/witnesses-on-{stack,r3c,cure}.txt`, the cure's 10 new unit files run on each tree's sources): on the stack 35 red and 1 green as above, with 3 files that cannot load (TextMark's 10 tests, the sheet's 12, the ease's 4); on `r3c` 11 red, exactly this round's 11 new tests, and 51 green; on the cure 62 of 62 green.

Row heads: `row-B16-textmark` c404b8a, `row-B19-depth` 316b5a1, `row-B19-demo` c7d3a31, `row-O388e` 52c2bfd, `row-O375-L3` a5d0dbe, `row-O375-L1` 05aa9cb, `row-GC15` c3bdada.

### TextMark

- As round 1 built it: `src/components/text-mark/`, three `@utility` recipes in `src/styles/typography/utilities.css`, the `./text-mark` subpath, the README in `canon-doc.mjs`, and the three utilities in `.published-roster`. HandMark is untouched and names TextMark as its successor; it leaves in 12.0.0.
- Round 2's two cascade cures, one cause: the copy's glyphs (`color: var(--_mark-text, inherit)`, the layer sets `--_mark-text: transparent`) and the run's own decoration (`--_mark-deco`). Both reach the utilities through private custom properties, because `text-mark.css` cannot outrank a utility.
- This round: the README's offset note (above).

### Depth

- `src/styles/depth.css` is the prototype's sheet with `--depth-lag` reading `var(--route-parallax)`, and every rule that matches a `data-depth` or `data-depth-lag` element scoped to a scene (`:where(.depth) [data-depth="figure"]` and so on), at zero added specificity. `src/styles/index.css` imports it after `scroll-choreography.css`.
- The title placement sets its lines an em apart (`line-height: 1`).
- The timeline is the scene's `view()`, so it takes the scroller's scroll padding as its inset. The demo's scroller keeps 92 px at its end for the bottom dock, so a scene's travel starts when its top clears that band.

### The demo

- The front page opens on one title scene, "Glass" behind the Blob and "UI" in front; the Blob trails the page. The landing's Blob tone and the story's share `demo/chassis/depth/depth-blob.ts`.
- `/compositions/depth` holds the three placements; the travel as set, at half and still, each at its own address; a switch cross-fades. Still keeps the room.
- The boot graph's ceiling is 505 KiB on 11.2.2, with the reason in `tests/gates/boot-graph.test.ts`.

### A scroller's own progress (O-388 (e))

`useScrollProgress({ scroller })`: the element's own scroll as 0 to 1, 0 while nothing overflows. One listener, frame-coalesced; a ResizeObserver on the scroller and its children; a MutationObserver hands each added child to it. It attaches only while `enabled`. The viewport form is unchanged.

### Constellation (O-375 L1)

Every prop is live, and `pause()` and `resume()` are exposed. A new `link` or `opacityCeiling` eases to its value, and a new `count` or `seed` fades out, is replaced and fades in, all on one wall-clock ease (τ 120 ms; 30 ms under reduced motion, each way about 150 ms). The field reports `settling` while any of them is unlanded, so the loop draws it under reduced motion and while paused, whether the pause came before the change or during it, and parks once it lands. A well turned back on while its pull eases away stays.

### Aurora, Blob and FourierField take a change over frames (O-375 L3)

- One ease, `src/composables/glass/configEase.ts` (private): each number in a config eases from what the last frame drew toward the live value, closing `1 − exp(−dt/τ)` of the gap a frame on the wall clock (τ 160 ms; 40 ms under reduced motion, 95% there in 120 ms). A hue beside `L` and `C` turns the short way. A string, a flag, a mode or a named key takes the new value at once, so each surface decides how those change. Arrays grow from their last entry and drop their tail.
- **Aurora** (`runtime.ts`): the runtime eases its drawn config before each frame. A change that makes a different field fades the field to the floor on τ/2, is taken at the bottom, and fades back in. A capture and the first frame snap. `settling` is on `AuroraInstance`, and the settle beacon (`data-aurora-settled`) waits for it.
- **Blob** (`Blob.vue`, `blobSimulation.ts`, `useBlobSatellites.ts`): the renderer reads the config through the ease; the simulation steps it before each frame and keeps the loop drawing until it lands. A satellite past a new `satelliteCount` merges into the body and is dropped once absorbed; one added emerges. Under reduced motion or at `tempo` 0 one leaving fades out where it stands and one added fades in, each in 120 ms on the wall clock. A config edit wakes a parked loop.
- **FourierField** (`useFourierField.ts`): the config and the palette ease; a new spectrum fades the field to the floor, is taken there and fades back in; the clock reads the eased speed.
- **The loop** (`createCanvasLifecycle.ts`): a frame hook `settling` keeps the loop drawing under reduced motion, and held frames draw while paused, until the change lands; then it parks as before. A pause that lands during the change hands it to held frames (this round). WebGL, WebGPU and Canvas2D forward it.
- Unit witnesses: `configEase.test.ts` (4), `webgl/settlingPaint.test.ts` (6), `aurora/config-ease.test.ts` (4), `blob/blob-config-ease.test.ts` (5), `fourier-field/fourier-config-ease.test.ts` (3). `fourier-enter.test.ts`'s spectrum stub now returns a value, since the field reads it each frame.

### The floating-blur note (G-C1-5)

Unchanged: a zeroed floating or overlay blur leaves the thin veil and makes every floating plate see-through; the flat form is `surface="opaque"` on DialogContent and SheetContent and `data-surface="opaque"` on the other contents.

## Gates on the cure

On `d5cf380` in `trees/r1`, each a guarded run (`tools/r3/checks.sh`, `readings/r3/log.txt`). The cure at `0aac78b` differs from it in one CHANGELOG line (`AuroraInstance`'s `settling`), and the one test that reads the CHANGELOG, `consumer-prose.test.ts`, passes on it (6 of 6, `consumer-prose-cure-final.txt`).

- **Typecheck** (`npm run typecheck`, source and tests): exit 0 (`typecheck-cure.txt`).
- **The library build** and **the demo build** pass (`lib-build-cure.txt`, `demo-build-cure.txt`).
- **The full suite** (`vitest --maxWorkers=2`, with `dist/` and the cure's `dist-demo/` built in the tree and the eight `docs/` files CI checks out taken from release/11.2.2): 372 files pass; 3,233 tests pass, 5 fail as expected, 1 is skipped (`vitest-cure.txt`). Boot-graph is among them, on the cure's own build.
- **The boot graph:** 516,046 B against 517,120 (item 1).
- **The packed size** (`ratchet.txt`, `npm pack`'s files summed as the bundle ratchet sums them): the stack 3,284,202 B in 929 files, the cure 3,310,535 B in 936, +26,333 B in 7 more files. 11.2.2's own datum is 3,285,898, and the stack's build reads 1,696 B under it: the datum was last rebound at 60c5e9a48, and afc09b646 after it changes the dock's `run.css` and `constants.ts`. That gap is 11.2.2's, for its own landing. The gate takes the datum by exact equality, so this lane leaves `.bundle-ratchet` as it is. The 11.3.0 cut rebinds it once, on the merged tree, with the API lane's growth in the same number.

## Constellation in the browser (round 3)

`tools/r3/l1/probe.cjs` mounts the built library's Constellation (32 nodes, `pointerReactive` off, a 480 × 320 stage) with reactive props, one browser per run and a new context per cell, light and dark, with and without Reduce Motion. It reads the canvas every animation frame: its ink (the sum of its alpha) and its peak (the largest alpha, which a node's centre reaches at full presence). Three builds in each run: the library on the 11.2.2 stack (`lib-1122-stack`), on round 2's rows carried to 11.2.2 (`lib-1122-r2`, the code the critic read) and on the cure (`lib-1122-cure`). `tools/r3/l1/summarize.py` prints each cell with its verdict (`readings/r3/l1/summary-<engine>.txt`):

- **pause:** a new `seed`, then `pause()` 90 ms later, read for 1.5 s held. It holds when the held frames land the new field at full presence (its peak within 5% of the peak before) and then stop changing.
- **link, ceiling:** `link` 132 → 260 and `opacityCeiling` 1 → 0.4, with the field running, and again after `pause()`. Each holds when the change arrives (a tenth of the ink or more, 90% of it within 400 ms) and no frame takes more than 0.35 of it (0.65 under Reduce Motion, where the ease is shorter).

| Build | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| the stack (11.2.2) | fails all 20 cells: no `pause()`; `link` never reaches the field (the ink moves by the field's drift alone, −2%), and under Reduce Motion neither prop paints in 700 ms; `opacityCeiling` drops 60% of the ink in one frame | fails all 20: no `pause()`; `link` never reaches the field (the ink moves under 1% by drift alone), and under Reduce Motion neither prop paints in 700 ms; `opacityCeiling` drops 60% of the ink in one frame |
| round 2's rows on 11.2.2 | fails 18 of 20, the critic's readings: a pause 90 ms into a new seed holds the field at 0.53 of its peak (ink 42,678 of 86,369 light, 43,164 dark) for the whole pause; `link` takes 0.79 of its change in its first frame and `opacityCeiling` 0.99; paused, or under Reduce Motion, neither paints in 700 ms. The two that hold are the pause under Reduce Motion, which round 2's own wake chain finished | fails 18 of 20, the same way: the pause holds the field at 0.54 (light) and 0.60 (dark) of its peak (ink 47,435 and 53,684 of 93,808); `link` takes 0.79 to 0.83 of its change in its first frame and `opacityCeiling` 1.00; paused, or under Reduce Motion, neither paints in 700 ms. The two that hold are again the pause under Reduce Motion |
| the cure | holds all 20: the pause lands the new field at full peak (255) and then holds still, in each theme and motion; `link` and `opacityCeiling` take at most 0.05 to 0.09 of their change in a frame with motion, 90% there at 275 to 356 ms, running or paused; under Reduce Motion at most 0.16 to 0.24 a frame, 90% there at 82 to 100 ms over 10 or 11 frames, running or paused | holds all 20: the pause lands the new field at full peak and then holds still; with motion at most 0.08 to 0.15 of a change in a frame, 90% there at 314 to 354 ms, running or paused; under Reduce Motion at most 0.28 to 0.45 a frame, 90% there at 89 to 117 ms over 5 to 7 frames, running or paused |

`void-chromium-unready.json` is not a reading: that run served the library's imported sheets as CSS to a module script, so the page never mounted.

## Read in round 2 on v11.2.1, standing on 11.2.2

The readings below were taken in round 2 on the v11.2.1 stack and the round-2 cure, whose code in these rows this round changes only in the loop's pause hand-over and Constellation's eases (above). 11.2.2 changes nothing they read (Not run, below). The builds they name (`tools/out/l3b-v1121-*`, `l3c-v1121-*`, `marks-v1121-cure`, `demo-v1121-*`) are deleted (ROOT); their readings stay under `readings/r2/`.

### The substrate change probe (O-375 L3)

`tools/l3/`: a page built from the tree (`l3/` in `trees/r1`, untracked) mounts a Blob (`BLOB_CONFIG_DEFAULTS`, tempo 0), an Aurora (`DEFAULT_AURORA_CONFIG` on its still field) or a FourierField (`DEFAULT_FOURIER_CONFIG`, its clock held by `freeze`) in a 320 px stage, so the only motion after a change is the change. The probe captures the stage, sets `geometry.bodyRadius` to 0.15 (Blob), `nuclei.0.x` to 0.75 (Aurora) or `trailArc` to 0.9 (FourierField), captures as fast as the engine allows for 700 ms and once more at 1.5 s, and reads each capture's distance from the first as a share of the last. A cut reads about 1 at the first capture; a change that never arrives reads no change at all. Four cells a surface: light and dark, with and without Reduce Motion. Chromium runs on ANGLE Metal (`L3_GPU=1`, the headless shell): on SwiftShader the Aurora's field does not draw 30 frames in a minute. On ANGLE Metal all three take WebGPU (`tools/l3/diag.mjs`); on SwiftShader the Blob takes WebGL 2 and there is no WebGPU adapter. Builds `tools/out/l3b-v1121-{stack,cure}` (Blob and Aurora in Chromium) and `l3c-v1121-{stack,cure}` (the same page with FourierField added: FourierField in Chromium, all three in WebKit); readings `readings/r2/v1121/l3/`, `tools/l3/summarize.py` prints them.

| Cell | Chromium, the stack | Chromium, the cure | WebKit, the stack | WebKit, the cure |
|---|---|---|---|---|
| Blob, light | 0.967 at the first capture (28 ms): a cut | 0.137 at 25 ms, 95% at 531 ms, largest step 0.192 | 0.004 at 23 ms, then 0.966 in one step: a cut a frame late | 0.095 at 23 ms, 95% at 510 ms, step 0.178 |
| Blob, dark | 0.952 at 26 ms: a cut | 0.122 at 28 ms, 95% at 696 ms, step 0.145 | 0.002 at 22 ms, then 0.953 in one step | 0.002 at 20 ms, 95% at 609 ms, step 0.138 |
| Blob, light, reduced | no change in 1.5 s: the parked loop never draws it | 0.794 at 27 ms, 95% at 86 ms, step 0.104 | no change in 1.5 s | 0.677 at 24 ms, 95% at 85 ms, step 0.141 |
| Blob, dark, reduced | no change in 1.5 s | 0.741 at 24 ms, 95% at 107 ms, step 0.125 | no change in 1.5 s | 0.625 at 18 ms, 95% at 127 ms, step 0.116 |
| Aurora, light | 1 at 41 ms: a cut | 0.278 at 40 ms, 95% at 439 ms, step 0.198 | 1 at 21 ms: a cut | 0.12 at 16 ms, 95% at 442 ms, step 0.12 |
| Aurora, dark | 1 at 46 ms | 0.283 at 41 ms, 95% at 457 ms, step 0.197 | 1 at 20 ms | 0.12 at 16 ms, 95% at 436 ms, step 0.134 |
| Aurora, light, reduced | 1 at 45 ms | 0.774 at 49 ms, 95% at 125 ms, step 0.151 | 1 at 19 ms | 0.646 at 16 ms, 95% at 103 ms, step 0.146 |
| Aurora, dark, reduced | 1 at 47 ms | 0.772 at 46 ms, 95% at 131 ms, step 0.152 | 1 at 17 ms | 0.635 at 13 ms, 95% at 90 ms, step 0.101 |
| FourierField, light | 1 at 21 ms: a cut | 0.158 at 27 ms, 95% at 534 ms, step 0.106 | draws nothing (below) | draws nothing (below) |
| FourierField, dark | 1 at 25 ms | 0.159 at 29 ms, 95% at 511 ms, step 0.129 | draws nothing (below) | draws nothing (below) |
| FourierField, light, reduced | 1 at 25 ms | 0.671 at 29 ms, 95% at 125 ms, step 0.155 | draws nothing (below) | draws nothing (below) |
| FourierField, dark, reduced | 1 at 22 ms | 0.589 at 35 ms, 95% at 119 ms, step 0.255 | draws nothing (below) | draws nothing (below) |

The change is the same size on both sides (mean channel distance: 24.6 and 42.0 for the Blob, 62.2 for the Aurora, 0.88 and 1.59 for FourierField's thinner trail), and a still page reads under 0.06. In Playwright WebKit (26.5) FourierField paints nothing a capture can read, on the stack and on the cure alike (no change, no noise), so it is read in Chromium only; its unit witnesses stand for both. `void-swiftshader-no-colour-stack.json` is not a reading: the first harness gave the Blob no `color` (a required prop), so nothing drew.

### W-B.16's browser gates (the round-2 cure on v11.2.1)

Harness: `tools/marks/` on `tools/out/marks-v1121-cure` (the marks page built on the cure at `213e490`, whose tree differs from `744200e` only in the boot-graph test's comment). Readings in `readings/r2/v1121/marks/cure/`; `tools/marks/summarize.py readings/r2/v1121/marks cure` prints them. Chromium 149.0.7827.55 and Playwright WebKit 26.5; both themes where the cell names them. The stack column is round 2's reading of HandMark on 11.2.1's branch (`marks-stack`), the control.

| Gate | What it reads | Chromium | Playwright WebKit | The stack (HandMark) |
|---|---|---|---|---|
| G-DRAW, the sheet | each mark's animated properties, its time, reads of layout in the draw window | `transform` only, 330 ms, 0 reads, 11 marks at 390 and 1440 | the same | `opacity` and `transform`, 330 ms, 0 reads |
| G-DRAW, the swap to rest | pixels that change when a landed mark gives way to its rest form, per fixture (13) | 0 on 12 of 13 fixtures for each kind; the link's underline 8 device px and the nested highlight 25, each one small patch (below). Round 2: the underline 4 to 12 px on eight fixtures, from the run's own decoration under the copy | underline 0 on all 13. Highlight 0 on 11; the nested one 25 px (the same patch as Chromium's); the link 753 px, a 1 px line under the band (below) | |
| G-DRAW, a late face | a mark landed before its face loads, against rest, and after the face | 0 and 0 px, both kinds | 0 and 0 px, both kinds | |
| G-DRAW, far below the fold | the mark waits at load and after 1 s; landed against rest | waits; 0 px for both kinds (round 2: the underline 8 px) | waits; 0 px for both kinds | |
| G-SEEN | the mark's pixels in a clipped run against the same run unclipped (ellipsis, line clamp, scroller) | underline 1232 / 1232, 1856 / 1864; highlight 5309 / 5309, 8613 / 8613 | underline 1224 / 1224, 1860 / 1860; highlight 5570 / 5570, 8369 / 8331 | |
| G-SELECT | text pixels unselected → selected, at rest | light 4631 → 4631, dark 5100 → 5103; forced colours as a run with no mark (4589 → 0 against 4605 → 0). The bite (the mark over the text) reads 4631 → 14709 | light 4664 → 4664, dark 4775 → 4778. WebKit does not emulate forced colours, and its bite reads as the cure does (4775 → 4778), so this gate catches its bite in Chromium only | |
| G-INK | the words' ink a mark crosses, 216 rows of faces, sizes and skip-ink | 0 on 215 rows; one row ("Wake County", 16 px, one of eight sub-pixel offsets) 2 device px. Marks run past the words at most 3.5 px | 0 on all 216; 3.5 px | 9.5 (Chromium) and 10 px (WebKit) past the words |
| G-SEAT | the underline's top under the baseline, its thickness | 0.078 to 0.088 em, 6 px, five faces at 85 px | 0.076 to 0.084 em, 6 px | |
| G-CLEAR | the clear form across ten faces at 16 to 85 px (96 rows) | 1 piece and 0 crossings on every row; its top 0.22 to 0.281 em. The bite (no clearance) crosses 154 px | 1 piece, 0 crossings on every row; 0.239 to 0.288 em; the bite crosses up to 249 px | |
| G-STILL | reduced motion, print, forced colours, no script | reduced and print: 0 running, 11 drawn, coverage 1 at the first frame; forced active; no script: coverage 1 on every row | the same; no script: coverage 1 on all 11, both kinds | no script: underline coverage 0, highlight 1.84 to 2.06 |
| G-SEEN, in view | a mark below the fold | not drawn after 1 s; drawn on scrolling in | the same | the same |
| G-SCROLL | animations running 100 ms after a scroll stops | the marks' own draws only (`text-mark-window`, `text-mark-slide`); none at 1 s | the cell is Chromium's | HandMark's `hm-reveal`, `hm-frame`, `hm-settle` |
| G-STALL | a mark drawing through a 50 ms blocked task at 4× CPU | `transform` only, 0 reads in the task, 4 to 6 frames inside it, the control moved. The mark is 0.365 to 0.508 drawn at the task's start and rises 0.28 to 0.40 inside it (85 px underline 0.508 → 0.784, highlight 0.403 → 0.798, 42 px underline 0.365 → 0.769) | unmeasurable: WebKit's screencast takes no frame inside a blocked task | `transform` and `opacity` |

- **A highlight inside a link, in WebKit (open; round 2's cascade cure exposes it).** At rest WebKit paints the band over the link's own underline, so the underline stops where the band starts; Chromium paints the underline over the band. While the band draws, the host's band is clear and the copy's lies under the host's text, so in both engines the link's underline runs on under the band, as at rest in Chromium. In WebKit that 1 px line, the band's length, goes at the swap (753 device px in a 392 × 2 strip). Before round 2's cascade cure the host's band hid it from the first frame, with the whole mark. The copy cannot sit between an ancestor's underline and the glyphs, so a cure is either the copy carrying the ancestor's decoration or WebKit's rest form changing. It stays open in round 3, whose items were the critic's four; the TextMark README already says a mark does not go inside a link, for this reason.
- **The CHANGELOG's claims.** Right to left: the `rtl` fixture draws and rests with no change at the swap (0 px, both kinds). Wrapping: `inline` (three lines), `rtl` (two) and `nested` (four) draw each line in turn and read 0 px at the swap but the nested highlight's one patch below; the line-clamped run (four lines) is G-SEEN's. Print, forced colours and no script: G-STILL; with no script the 11 marks cover what they cover at rest on screen and in print (coverage 1 on all 11, both kinds).
- **G-INK's one row.** "Wake County" in the 16 px face crosses 2 device px at one of the eight sub-pixel offsets in Chromium, 0 at the others; recorded, not cured. It is the static skip-ink stub after the last descender, the engine's own underline (OQ-3's default).
- **The swap's two patches (open).** The link's underline differs by 8 device px, in one 13 × 4 px patch at the skip-ink gap under the "p" of "program"; the nested highlight by 25 px, in one 6 × 5 px patch where the italic "September" meets "and". At both, the copy, set line by line, breaks the decoration a pixel off the host's. The gate's clause is 0; neither is cured. `chromium-comp2.json` is the reading; `chromium-final.json`'s `comp-*` cells are the read before the cell's wait was fixed (above).

### W-B.19's browser gates (the round-2 cure on v11.2.1)

Harness: `tools/depth/gates.mjs` on `tools/out/demo-v1121-cure` (the demo built on the cure), the landing and `/compositions/depth`; `tools/depth/summarize.py` prints them (`readings/r2/v1121/depth/summary-*.txt`). Cells: 390×844 and 1440×900 in light and dark, and 360×800, 768×1024, 1024×768 and 1920×1080 in light for cover, rate and flow. Chromium 149.0.7827.55 in the default headless lane, and Playwright WebKit 26.5. The rate and ends formula counts the scroller's 92 px end inset.

| Gate | What it reads | Chromium | Playwright WebKit |
|---|---|---|---|
| G-COVER | how much of each word behind the figure it covers; that the front words are not covered; how far the front words sit on the figure | behind: a line at most 0.075, a letter at most 0.378 (the `s` of "Glass"), over eight cells. Front: covered 0 everywhere; on the figure 0.568 to 0.682 (the landing's "UI"), 0.182 to 0.248 (the story's "glass"), 0.582 to 1 (the stage's figures) | behind: a line at most 0.087, a letter at most 0.388 (the `s` of "Glass"). Front: covered 0 everywhere; on the figure 0.564 to 0.685 ("UI"), 0.177 to 0.25 ("glass"), 0.697 to 1 (the stage's figures) |
| G-READ | contrast of every run against what is under it | behind: at least 7.18:1. Front: the landing's "UI" at least 6.35, the story's "glass" at least 7.12, the caption and the stage's figures at least 11.21; no front run has a point under 4.5:1 in any cell (round 2: the story's "glass" 1.54 at its lowest) | behind: at least 7.17:1. Front: "UI" at least 6.26, "glass" at least 7.12, the caption and the stage's figures at least 11.21; no front run has a point under 4.5:1 in any cell |
| G-RATE | the lag's travel per 100 px of scroll against the formula; the text's; the largest jump | every scene equals the formula to 0.002 per 100 (the landing's title 98.598 at 390, 95.785 at 1440; the caption 93.413 at 1440); the text 100 per 100; the largest jump 0.519 px over the rate. The caption's top reading, up to 99.335, is from steps inside the 92 px band, before its travel starts | every scene equals the formula to 0.002 per 100; the text 100 per 100; the largest jump 0.519 px over the rate |
| G-ENDS | the lag's offset at the start and at its ends | the offset at the start equals the formula (−0.897 against −0.897 … −9.64 against −9.639); the lag reaches ±T at its ends (the caption ±44, T 44); the figure never leaves its scene (0 px) | the offset at the start equals the formula to 0.005 px (−9.324 against −9.319 at 1440); ±T at the ends; the figure never leaves its scene |
| G-FLOW | overflow, and the view timeline's support | page and scroller wider by 0, view timelines on, eight cells | wider by 0, view timelines on (WebKit 26.5), eight cells |
| G-STILL | reduced motion and `?travel=still` | no animation and no translate; the scenes keep their heights (844 and 900, the stage 282.8 and 804.22); the caption's picture equals its window (284 × 213, 704 × 528). With motion the picture is the window plus its travel (248.5 against 213, 616 against 528) | the same: no animation and no translate; heights 843.98 and 900, the stage 282.8 and 804.58; the caption's picture equals its window, and with motion is the window plus its travel (248.5, 616) |
| G-NAME | the accessible names, repeats, hidden text, a drag across a scene | one heading "Glass UI" (level 1), one "Liquid glass" (level 2), the figure's caption, the stage's region; no repeated or hidden strings; a drag reads `Glass\nUI` and `Liquid\nglass` | the same names, no repeats, no hidden text; the same drags |
| G-SELECT | a triple click in a run | selects that run: "Glass", "Liquid", "download" | the same |
| G-RESTRAINT | lags per scene, a lag on text, a lag in a stage, the figure's shadow, presses under a run, moving scenes in view | one lag per scene, none on or holding text, none in a stage, no shadow on the figure, no press under a run; at most one moving scene in view. The stack's front page and story have no scene and no moving scene (390 and 1440) | the same |
| G-COST | per 100 px wheel step at 4× CPU, three runs, with and without the lag | no layout rooted in a scene; the same layouts with and without the lag (1 a run on the 390 front page, 17 to 18 on the 1440 one, 0 on the story), all at the document (11.2.1 changes nothing under `demo/` over the 63f stack, so the 1440 front page's 15 more than round 2's come from 11.2.1's style sheets or from the load, not from the lag); 0 style writes; no listener on the scroller or a scene (the Blob's canvas holds its visibility and context listeners). The lag's median cost a 100 px step, with against without, interleaved: 40.7 against 59.6 ms (390, front page), 52.2 against 64.8 (390, story), 438.3 against 403.3 (1440, front page, its six runs 380 to 736), 91.8 against 94.4 (1440, story). The machine ran at load 23 to 27 through this run, and every median is 1.5 to 3 times round 2's on the 63f stack, where the 1440 front page read 2 layouts a run and 186.9 against 194.4 ms; this run cannot place the 35 ms at the 1440 front page. The bite (the lag on `top`) lays out 10 to 28 times a run | WebKit gives no trace: the lag is `translate` on a view timeline, 0 style writes, and frame pacing a 100 px step with against without the lag: the story 18 against 18 ms p95 at 390 and 18 to 21 against 18 to 21 at 1440, no frame over 33 ms; the front page 18 to 26 against 18 to 19 at 390, 24 to 36 against 19 to 31 at 1440, with 0 to 2 frames over 33 ms either way (the Blob's own loop runs there) |
| Outside a scene (the critic's item 4) | position, z-index and animation of each `data-depth` role outside `.depth` | `static`, `z-index: auto`, no animation, at 390 and 1440, both themes. Round 1's cure: `relative` with z-index 10, 11 and 0, and `absolute` (`readings/r2/depth/chromium-r1-leak.json`) | the same, at 390 and 1440, both themes |

### The front page's cost

Read in round 2 on the 63f stack's demo and the round-2 cure's (`readings/r2/depth/chromium-landing-cost-{gpu,swiftshader}.json`); 11.2.1 changes nothing under `demo/` or in the Blob over that stack, and the cure's Blob is the same, so it was not read again. `tools/depth/landing-cost.mjs`: 3 s at rest at the top, then twelve 100 px wheel steps, at 4× CPU, two rounds alternating.

| Lane, cell | Main thread at rest, ms a second (stack → cure) | Frames at rest, p50 / p95 ms | A scroll step, ms (stack → cure) | Scroll frames, p95 ms (stack → cure) |
|---|---|---|---|---|
| GPU (ANGLE Metal, M5 Max), 390×844 | 40, 42 → 138, 137 | 8.3 / 10 in both | 41, 38 → 45, 44 | 17, 17 → 18, 25 |
| GPU, 1440×900 | 100, 111 → 121, 128 | 8.3 / 10 in both | 46, 45 → 48, 45 | 24, 23 → 18, 18 |
| SwiftShader, 390×844 | 32, 29 → 423, 452 | 8.3 / 10 in both | 37, 36 → 41, 46 | 16, 15 → 10, 16 |
| SwiftShader, 1440×900 | 33, 38 → 1,004, 1,001 | 8.3 / 10 → 25 / 34 | 36, 34 → 134, 138 | 34, 34 → 65, 59 |

On the GPU the Blob's own loop costs about 97 ms a second of a 4×-throttled main thread at 390 (about 24 ms a second unthrottled) and about 19 at 1440, and the frames hold. On SwiftShader the Blob's shading lands on the CPU and at 1440 takes the whole main thread; that is the software renderer, not a device. A phone's own cost is not read; the owner's Safari look at the close is also the phone's look at this loop.

## Neighbouring lanes

- **The API lane (`design/m1-api`, round 4, `cure.patch` sha256 `0afc01cf…`).** Its base is v11.2.1, and its landing says 11.3.0 measures again over 11.2.2. On a scratch index over release/11.2.2 with this cure applied, its `cure.patch` applies in every file but two, where both lanes open the same block: `CHANGELOG.md` (both open an 11.3.0 section) and `tests/gates/boot-graph.test.ts` (its row 19 raises v11.2.1's 496 KiB to 497; 11.2.2 already holds 503, and this cure 505). In `trees/r1`, branch `both1122` is that tree less those two files (`readings/r3/apply-check.txt`).
  - **The boot graph with both, on 11.2.2:** the demo built on `both1122` reads 516,787 B in 58 files (`readings/r3/eager-stack-both.txt`): 11.2.2 +2,746 (`routeTransition` +1,622, the entry +961, `DialogDescription` +163). 505 KiB holds it with 333 B to spare, so the API lane's row 19 drops when both land: keep this lane's 505 KiB block, and whichever lands second measures again on its own build. If the API lane grows by more than 333 B in the eager graph before then, the ceiling goes to 506 KiB with both reasons in the comment.
  - **The CHANGELOG:** keep one `## 11.3.0 — unreleased` heading and its opening paragraph, the API lane's entries, then the seven entries in `CHANGELOG-11.3.0.md`.
  - The suite on `both1122` was not run; only its demo build and eager graph.
- **The tenth dock pass (`bl/dock/wi8`, at `0d366fc95`, on v11.2.0).** Files both change: `Blob.vue`, the Aurora and Blob READMEs, `constants/presets.ts` (Aurora's), `package.json`. On a scratch index of that branch this cure's hunks in each apply, and so do this round's hunks in `createCanvasLifecycle.ts`, `useCanvas2D.ts`, `useConstellation.ts` and Aurora's `runtime.ts`. `boot-graph.test.ts` conflicts there only because the branch predates 11.2.1's and 11.2.2's own ceilings; `CHANGELOG.md` as above.
- **11.2.2** is the stack. Its files outside `docs/` are the dock's, the shared focus reader, the exit clock's shadow-root read, the boot graph, the ratchet and the version; none is a file this cure changes but `CHANGELOG.md` and `boot-graph.test.ts`, which merged by hand (above).

## Routed, held and asked

- **Ride the tenth dock pass (`bl/dock/wi8`), which owns those files:**
  - LF-14 (Home Assistant's lopsided seat): cured there by the content-wide seats.
  - G2, G3, G4 and G14: RULINGS-8 places them (RU-95, RU-98, RU-99, RU-115); RU-99 rules G4 (1).
  - G9 is owner question 12 (default: the search helper and its names stay to 12.0.0); G12 is owner question 14 (default: no change).
  - atlas's `data-morphing`: public on the dock's root in that pass.
- **M-12/held (G8)**, the command palette's height ease, rides W-B.17's follower in 11.4.0, behind its layout-cost reading.
- **Asked of the design seat (`DESIGN-ASKS.md`):** the Metric voice (O-344, with O-218, LF-21, LF-29 and LF-33 as inputs), LF-7's grasp-blur token, C-28's one-edge Input, and O-382 (b), the Card elevations on a dark stage. O-382 (b) is in the brief's build list; its records hold a report and no design, and the change is one every consumer's dark Card would show, so it goes to design and to the owner first. The cited source lines read the same on release/11.2.2.
- **Safari's look at depth's close is the owner's (OQ-4):** Safari 26 on an iPhone, and one earlier version if a device is at hand. Watch the Blob's edge against the letters during a fast flick on the front page and on the Depth composition. If it shivers, the layer is a frame behind the page, and Safari ships the still picture. Headless WebKit cannot show this.

### The precepts text

`precepts.patch` is the seven edits of `design/depth/PRECEPTS-ADDENDUM.md`, 32 lines added and 2 removed in `restraint.md`, `motion-canon.md` and `affordance-map.md`. release/11.2.2, v11.2.1 and master all pin `docs/precepts` at `576ef9d` (origin/main), and the patch applies to an archive of `576ef9d` (`git apply --check`, this round). The local clone's `76bf0fb` is an ancestor of `576ef9d`. Nothing is committed. To land it in the same commit as the depth rows:

```sh
# 1. The precepts repo: the seven edits on its main.
cd /Users/mkbabb/Programming/glass-ui/docs/precepts
git fetch origin && git status --short     # expect a clean tree at 576ef9d, origin/main
git apply /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/precepts.patch
git commit -am "Depth and parallax, spent once where they mean something"
git push origin HEAD:main
# 2. glass-ui, on the branch that lands this lane (cut from 11.2.2): the bump goes into the
#    commit that applies the cure (or the two depth rows), not a commit of its own.
cd /Users/mkbabb/Programming/glass-ui
git apply docs/tranches/BL/design/t17-1130/cure.patch
git add -A src demo tests tests-visual scripts package.json .published-roster CHANGELOG.md docs/precepts
git commit -m "11.3.0: TextMark, depth and parallax, live substrates"
# 3. The local precepts clone (at 76bf0fb, an ancestor of the new head).
git -C /Users/mkbabb/Programming/precepts pull --ff-only
```

## Not run

- W-B.16's and W-B.19's browser gates, the substrate change probe and the front page's cost were not read again on 11.2.2. They were read on v11.2.1 in round 2 (below), and 11.2.2 changes nothing they read: nothing under `src/styles/` or `demo/`, and no component they mount but the dock, which sits outside every scene and every marks fixture. Its exit-clock change adds an argument only the dock passes; the Blob imports `frameStep` from that module, which is unchanged.
- WebKit's G-STALL: its screencast takes no frame inside a blocked task. G-SCROLL is read in Chromium only.
- G-COVER's bites (a `transform` on the heading, the Blob at twice its size, the instrument with its face removed), its glass-Card clause (no composition has a Card figure) and the figure-as-body clause (a light Blob on a light ground cannot be told from it by pixel).
- G-COST's timing on a quiet machine: round 2's run at load 23 to 27 left the 1440 front page's 35 ms unplaced.
- An Aurora or Blob paused during a change, in a browser. The loop they share is read in the browser through Constellation (below) and in `settlingPaint.test.ts`; Aurora's `data-aurora-settled` under a pause is not read in a browser.
- The suite on `both1122`, the API lane's cure with this one: only its demo build and eager graph.
- Safari on a device, which is the owner's; Firefox (the machine law names Chromium and Playwright WebKit).
- WebKit's FourierField: Playwright WebKit paints nothing a capture can read there, on the stack and the cure alike.

## Machine events

- No run was refused or stopped. The zone stood near 522,000 elements; free disk 64 GB at the start and 59 GB at 00:22 (the browser floor is 40 GB).
- The checks ran 00:06 to 00:14 (`readings/r3/log.txt`); the demo builds, the full suite, the typecheck and every library build exited 0.
- Chromium's first probe run (00:14:36 to 00:17:42) mounted nothing: the page served the library's imported sheets as CSS to a module script (`void-chromium-unready.json`). Two one-cell Chromium runs (00:17:56 and 00:18:24, scratch output, since deleted) found that and checked the fix in `probe.cjs`; the reading run went 00:18:55 to 00:20:45.
- WebKit queued for the `webkit` lock at 00:20:45 behind other sessions' runs, took it at 00:40:03 and exited 0 at 00:41:55 (`readings/r3/l1/runs.txt`).
- This round removed round 2's builds and frames (ROOT), each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No process from this seat remains.

## The orchestrator's ruling at the close (2026-12-08 04:26)

The run (`wf_30384686-180`) ended at about 04:25 after three rounds. Round 3 cured round 2's four items: the boot graph, a pause during a change, link and opacityCeiling easing, and the id. Its critic did not hold, on one item. The rows go to the 11.3.0 landing, which builds this fix in its row's place, with a witness red on the row and green on the fix, in Chromium and Playwright WebKit, light and dark:

- **B1, Constellation's behaviour watch acts on identity, not value.** `useConstellation.ts` ~196 to 218 runs on every parent re-render that passes equal behaviour objects (the demo passes `wander` and `pinnedDrift` as inline literals). It resets `field.pinnedDrift` and `field.pinnedIndex`, so each live control change stops the pinned node dead and moves its anchor, and `pinNode(7)` snaps back to node 0 on an equal re-render.
  - **Cure, as the critic names it:** act on a change of value. Copy only `pinnedDrift`'s numbers onto the live drift state, and set `pinnedIndex` only when `pinned` changes.
  - **Witnesses:** the critic's re-render probe and `pinNode` case (`readings/critic-r3/`).
- **Notes taken at the landing:**
  - A seeded field's live count change reseeds from the seed at the replacement, so the README's "the same field every load" holds.
  - Switching Reduce Motion on while a pause eases calls `parkHolding()`, not `park()`.
  - LANDING's line that HandMark "names TextMark as its successor" is corrected: only the CHANGELOG names it.
- **Booked for 11.3.0's cut or later:** a held frame drops the pointer layer in one frame (the same on the base); FourierField's stop count could take its figure fade.
- **Stacking:** the rows apply over release/11.2.2's head except CHANGELOG.md and boot-graph.test.ts, which take one hand merge. The ratchet and the boot-graph ceiling are measured again at the 11.3.0 landing over 11.2.2, with the API lane's rows. The precepts patch applies on `576ef9d`.
- The design questions in DESIGN-ASKS.md stand for the owner and a design seat.
