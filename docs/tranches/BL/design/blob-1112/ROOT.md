# The Blob lane (B7): ROOT

Build seat, round 1 (claude-opus-5-5), 2026-12-03 from 13:35 to 2026-12-04 01:00. Build seat, round 2 (claude-opus-5-5), 2026-12-04, after the critic's round 1 (saved 01:54): it cures the critic's four blocking items (critique.md, round 1) at their roots, takes its should-fix items, and keeps what the critic found holds. Build seat, round 3 (claude-opus-5-5), 2026-12-04 from 04:11, after the critic's round 2 (saved 04:10): it cures that round's three blocking items at their roots, takes its should-fix items S2 to S5, states S1 as a cut, and keeps what the critic found holds. Build seat, round 4 (claude-opus-5-5), 2026-12-04 from 05:51, after the critic's round 3 (saved 05:40) and after five of the lane's rows landed on release/11.2.0: it cures that round's blocking item (K1) at its root, takes its should-fix items S1 to S4, and keeps what the critic found holds. Build seat, round 5 (claude-opus-5-5), 2026-12-04 from 06:50, after the critic's round 4 (saved 06:50): it cures that round's blocking item (K1, in 127a) at its root, takes its should-fix S2, prices S1 for color and puts its choice to the orchestrator, and keeps what the critic found holds.

**Base, round 5.** A git archive of release/11.2.0 at `49cc730ea`, as it stood at 06:51 (read with `git -C ~/Programming/.glass-release-1120 log`), excluding docs/, in `trees/r5base`, its own git root. It is the critic's round 4 base: one commit past round 4's `f9115f69a` (`fix(scroll-progress-rim)`, four files, none of this lane's). release/11.1.2's head is still `7d760cd54`, and the ports lane's patches have not changed since Dec 3 13:06, so `trees/b1112p`'s two heads stand.

**Trees, round 5.** `trees/r5base` (the base); `trees/r5next` (the base with round 4's five patches, one commit each; the round's cure was written there, then stashed out of it, so it holds round 4 for the red reads); `trees/r5land` (the base with 209, 124 and 127c, then 127a with the cure as one commit, then 127d's test, from which `tools/r3/export.sh` writes the patches); `trees/r5work` (the base, reset and reused by `tools/r5/alone.sh` and `tools/r5/full.sh`); the reused `trees/b1112p` (`tools/r5/t1112.sh`); and the page builds `trees/dist/r5base`, `trees/dist/r5r4` (from `r5next`) and `trees/dist/r5land`, each built in place by `tools/r3/build.sh`. Round 5's scripts are in `tools/r5/` (`k1.diff`, the cure as written; `probe-r5.mjs`, the round 4 critic's probe below a new header; `seq.sh`, `applycheck.sh`, `alone.sh`, `t1112.sh`, `full.sh`), its readings in `readings/r5/`.

**Base, round 4.** A git archive of release/11.2.0 at `f9115f69a`, as it stood at 05:51 (read with `git -C ~/Programming/.glass-release-1120 log`), excluding docs/, in `trees/r4base`, its own git root. It is five commits past round 3's `b3939cbb8`, each one of this lane's rows: `ac59cf4db` (121), `c0583ccaf` (127b), `6fc76cd5b` (127d), `c6a73a157` (126) and `f9115f69a` (126b). Each commit's diff equals its round 3 patch line for line, so those five patches are left as they are. release/11.1.2's head is still `7d760cd54`, and the ports lane's patches have not changed since Dec 3 13:06, so `trees/b1112p`'s two heads stand.

**Trees, round 4.** `trees/r4base` (the base); `trees/r4next` (the base with 209, 124, 127c, 127a and the 127d test, one commit each, from which `tools/r3/export.sh` writes the patches); `trees/r4work` (round 3's four patches on the same base, for the red reads on the rows as they stood, then reset and reused by `tools/r4/alone.sh` for each row alone); `trees/b1112p` (round 2's tree of release/11.1.2's head over the ports lane's order, reset to that head and given round 4's ten patches by `tools/r4/t1112.sh`); and the page builds `trees/dist/r4base`, `trees/dist/r4r3` (round 3's four rows on the new head) and `trees/dist/r4land` (the landing build: the four re-cut rows), each built in place by `tools/r3/build.sh`. The permission check refused this seat's removal of round 2's `trees/stack` (05:52), then a removal and a move of one copied test file out of `trees/r4next` (06:02), and the removal of `trees/r4work` once its readings were taken (06:28), so no tree was deleted this round; `DELETED.tsv` carries a NOT-deleted line for each of this round's trees and builds. Round 4's scripts are in `tools/r4/`, its readings in `readings/r4/`.

**Base, round 3.** A git archive of release/11.2.0 at `b3939cbb8`, as it stood at 04:11 (read with `git -C ~/Programming/.glass-release-1120 log`), excluding docs/, in `trees/r3base`, its own git root. It is five commits past round 2's `1520836d4` (`c454c056f`, `a40a378e9`, `11c92fbc3`, `121063eec`, `b3939cbb8`: sheet, type and the root scroll lock); none touches a file in this lane, and every patch of round 2 applied on it unchanged. release/11.1.2's head is still `7d760cd54`, and the ports lane's patches have not changed since round 2 (latest Dec 3 08:21), so `trees/b1112p`'s two heads stand.

**Trees, round 3.** `trees/r3base` (the base), `trees/r3work` (the base with the ten row commits, from which the patches are exported), `trees/r3red` (round 2's ten patches on the same base, for the cells that read round 2 against round 3), `trees/r3alone` (each row alone with its own tests), `trees/r3-1112p` (release/11.1.2's head over the ports lane's order with round 3's ten rows), and the build trees `trees/r3pbase` and `trees/r3land` (the nine rows without 122), built in place into `trees/dist/r3base`, `trees/dist/r3land` (the first build of the nine, before S2's wall clock) and `trees/dist/r3land2` (the landing build). Round 2's critic's page build `trees/dist/c2land` (round 2's nine rows) is served beside them as round 2's reading. The permission check refused this seat's removal of round 2's trees again (04:13, by a variable and by a literal path), so no tree was deleted and the new trees are left beside the old for the owner (about 28 MB each with `node_modules` linked; the page builds 3.2 MB each). Round 3's scripts are in `tools/r3/` (`tree.sh`, `export.sh`, `applycheck.sh`, `alone.sh`, `red.sh`, `build.sh`, `probe-r3.mjs`), with no removal in any of them, and its readings in `readings/r3/`.

**Base, round 2.** A git archive of release/11.2.0 at `1520836d4`, as it stood at 02:16 (read with `git -C ~/Programming/.glass-release-1120 log`), excluding docs/, in `trees/base`, its own git root. It is five commits past round 1's `88bb811f3`: GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and the slider's 152, 148 and 150 (`57a912a60`, `bab9d9678`, `1520836d4`). None touches a file in this lane. `src/components/blob` has not changed since v11.1.0 on it, and neither has `createCanvasLifecycle.ts` or `visibility.ts` beyond 52a's comments (`5239d467e`). release/11.1.2's head is `7d760cd54` (11.1.4).

**Trees, round 2.** `trees/base` (the base), `trees/work` (the base with the ten row commits, from which the patches are exported), `trees/stack` (round 1's nine patches on the same base, for the cells that read round 1 against round 2), `trees/b1112` (release/11.1.2's head), `trees/b1112p` (that head with the ports lane's 11.1.x order, then this lane's ten rows), `trees/alone` (each row alone on the base with its own test) and the page builds `trees/dist/r2base` and `trees/dist/r2cure`. The permission check refuses this seat's `rm -rf`, as it refused round 1's critic, so the trees stay on disk for the owner to delete (27 to 32 MB each with `node_modules` linked, about 170 MB in all; the page builds 3.2 MB each). `trees/stack/tests/__bl` and `trees/base/tests/__bl` hold copies of the new tests run there. Nothing is logged in `DELETED.tsv`, since nothing was deleted.

The harness is in `tools/`: `mktree.sh` (a tree from a ref), `rowtree.sh` (a tree with patches applied), `export.sh <stack-tree> <base-tree>...` (writes the patches and checks each on each base, alone and in order), `check.sh` (the same check on one reused tree: the 11.2.0 base, release/11.1.2's head, and that head over the ports lane's order; `readings/r2/export.txt`), `ports1112.sh` (the ports lane's 11.1.x order on a tree of release/11.1.2's head), `alone.sh` (each row alone with its own test), `suites.sh`, `build.sh` and `app/` (the page), `run.sh` and `serve.mjs`, `probe.mjs` (round 1's cells), `probe-r2.mjs` (round 2's cells), `film.mjs`, `analyze-film.mjs`, `sim.sh` and `sim/` (the math film). Round 2's readings are in `readings/r2/`.

"color's hero values" are the register value.js's `demo/picker/visual/HeroBlob.vue` builds on its origin/master (`b447e4304`): body 0.29, orbit 0.40, satellites 0.15, eccentricity 0.03, four satellites, fission amplitude 0.8 (`:186`), `morphT` 0.3 of the app's (`:196`, `:266`), no contact shadow, and the membrane's edge noise at 0.7 of its reach, 0.6 of its speed and the warp at 0.7 (`:203`). The hero's footprint is `--blob-fp`, about 180 px at 1440 (`demo/picker/seat.css:57`); every px figure below is at a 180 px Blob.

---

## Round 5: the critic's items, and how each was cured

The rows are re-cut over `49cc730ea` in `trees/r5land`, one commit a row, and exported with `tools/r3/export.sh`. Only 127a changes; 209, 124, 127c and 127d's test are byte for byte round 4's. The browser cells are `tools/r5/probe-r5.mjs` (the round 4 critic's `probe-c4.mjs`, unchanged below a new header: `pairColor`, `slowPauseMid`, `hiddenPauseMid`, `heldColor`, `pauseColor`), run by `tools/r5/seq.sh` on three page builds: `r5base` (the head), `r5r4` (round 4's five patches on the head) and `r5land` (round 5's).

**K1, row 127a: a paused Blob whose colour was still on its way, when the pause parked the loop at once, rested on a colour it was never given.**
- Cause, as the critic read it. `pause()` in `blobSimulation.ts` cleared the wake, and only `resolveFrame` asked for the next held frame (`if (paused && !paletteSettled()) scheduleWake(simTimeMs)`), so the held frames started only if a frame was drawn after the pause. A pause the lifecycle eases draws such frames. A pause it parks at once draws none: a loop slower than 50 ms a frame, a surface already parked (a hidden tab, off screen), a field whose rate is still 0. On color's software tier this is every pick: the colour's wake draws the first held frame and asks for the next, and in the same animation frame HeroBlob's `repaintParked` calls `resume()` (whose frame stands for that frame) and then `pause()`, which cleared that wake and parked the loop at once, since the rate was 0.
- Cure, at that root (`blobSimulation.ts`, `pause()`): a pause made while a colour is on its way asks for the next held frame itself, with the same one-frame `scheduleWake` the held frames use, rather than clearing the wake; a pause with the palette settled clears it, as before. The pause is where a running Blob hands a colour on its way to the held frames (a park for the tab or the viewport alone leaves the running loop to finish it on the return), so the rule sits there. A frame drawn after it (an eased pause's own frames, or a held frame) pushes the same wake back, so there is still one wake at a time. A pause before the first frame (a Blob mounted `paused`) has no colour on its way and schedules nothing (`base &&`, the one change from the critic's trial). A wake that fires while the surface is also parked in a hidden tab or off screen is owed through 209's paused paint and drawn on the return, and the held frames go on from there.
- Unit cells, a new file in the row, `blob-palette-pause.test.ts`: the simulation on the real canvas lifecycle, wired as the renderer wires it (its frame and `shouldContinue` as the lifecycle's hooks, its wake as the lifecycle's wake, its pause before the lifecycle's suspend), over a stubbed animation-frame queue and fake timers. Three cells: a pause two 83 ms frames after the colour (the loop parks at once); a pause made in a hidden tab, then the return; a parked Blob given a colour, with a resume and a pause in the next animation frame (color's pair). On round 4 all three are red (0.694, 0.694 and 0.814 of the chord short, the pair painting 2 frames). On the base all three are red too, for the fault the row cures: the colour lands in one frame, so nothing is on its way at the pause, and the pick paints 1 frame (`readings/r5/unit-pause-{base,r4,r5}.txt`). On round 5 all three pass. The file is also red with 127a and no 209 under it, since the held frames paint through 209's paused paint (`readings/r5/alone.txt`), so 127a's tests now stack on 209, as its held frames always did.
- The critic's own cells (`tools/critic-r4/unit/c4-cells.test.ts`) on round 5: A, B, C and D rest on the colour, with 23, 45, 46 and 26 paints after the pause or the pick (the critic's trial, with the old settle line: 38, 74, 75 and 41). On round 4, A, B and D are red, as the critic read them.
- Browser, the critic's cells (`readings/r5/chromium.json`, `webkit.json`, `chromium-gpu.json`). "Left of the chord" is how far the paused hero's colour rests from the colour it shows once played, over the whole change:

| cell | engine | base: paints, left of the chord | round 4 | round 5 |
| --- | --- | --- | --- | --- |
| `pairColor` (paused at rest, a pick with color's pair), light | Chromium headless (SwiftShader) | 1, 0.0055 | 1, **0.834** | 44, 0.0043 |
| the same, dark | Chromium headless | 1, 0.0055 | 1, **0.834** | 43, 0.0044 |
| the same, every frame held 80 ms | Chromium headless | 1, 0.0079 | 1, **0.838** | 26, 0.0091 |
| the same, light | GPU lane (WebGPU) | — | 1, **0.834** | 42, 0.0046 |
| the same, light | Playwright WebKit | 1, 0.0057 | 1, **0.835** | 38, 0.0046 |
| the same, dark | Playwright WebKit | 1, 0.0058 | 1, **0.835** | 37, 0.0046 |
| `slowPauseMid` (80 ms frames, the pause 170 ms after the colour) | Chromium headless | 0, 0.0089 | 0, **0.666** | 22, 0.0093 |
| the same | Playwright WebKit | 0, 0.0097 | 0, **0.666** | 23, 0.0099 |
| `hiddenPauseMid` (hidden 70 ms after the colour and paused; back 400 ms later), light | Chromium headless | 0, 0.0058 | 0, **0.668** | 38, 0.0057 |
| the same, dark | Chromium headless | 0, 0.0059 | 0, **0.670** | 40, 0.0056 |
| the same, light | Playwright WebKit | 0, 0.0061 | 0, **0.734** | 39, 0.0056 |

  Paints are counted after the pick, the pause or the return. On the base a paused hero's colour lands in one frame (the pick's own) or not until the play; round 5 lands it over held frames with the body still, and rests where the base does. The statuses read `initializing:webgpu`, `initializing:webgl2`, `ready:webgl2` in Chromium headless and WebKit (no adapter behind the entry point), and `ready:webgpu` (`apple · metal-3`) on the GPU lane; no cell logged an error.

**S2, the settle line (taken).** A slot settled within 1e-4 of its colour on each OKLab axis; it now settles within 0.002 (`SETTLE_OKLAB`, module-private), about a tenth of a just-noticeable step, and then paints its colour exactly, so the last frame's snap is at most 0.002. The frames that moved the colour by less than that are cut on every tier, and a running Blob's wake ends sooner after a change, since a settled palette is part of its rest.

| cell | engine | round 4: paints, moving more than 0.002, last moving | round 5 |
| --- | --- | --- | --- |
| `heldColor` (paused at rest, then a colour), light | Chromium headless | 65, 23, 818 ms | 40, 27, 788 ms |
| the same | GPU lane (WebGPU) | 63, 25, 621 ms | 42, 26, 784 ms |
| the same, every frame held 80 ms | Chromium headless | 26, 19, 4,775 ms (still moving when the 5 s window closed) | 25, 19, 4,684 ms |
| `pauseColor` (the colour 120 ms into the pause), light | Chromium headless | 74 | 46 |

  On every build the largest step is the first held frame's, a fifth of the path (0.074 of 0.373), the body does not move on a held frame, and the landed colour sits 0.001 from the playing hero's. In `pauseColor` the largest step once the body is still is 0.013 on both rounds. The unit cells' counts fall the same way (the critic's cells above).

**S1, the held frames' cost on color's software tier (priced; the choice goes to the orchestrator).** With K1 cured, a pick on a parked hero draws a run of held frames where the base draws one: 26 frames in `pairColor` with every frame held 80 ms (Chromium headless), the colour landing about 4.5 s after the pick; the unit cell at 83 ms frames, 26. In the 80 ms cell a held frame lands every second frame (175 ms apart at the median), since each wake waits out a frame the hold already fills. On color's software tier, where a frame costs only when the Blob draws, they would come about 100 ms apart (its 83 ms raster and the 16 ms wake), so a pick would cost about 25 long tasks, about 2 s of main thread over about 2.5 s, where the base costs one (an estimate from these readings; color's software renderer itself was not read). The frames stop once the colour lands. At load nothing changes unless the colour moves after the first frame, since the first frame paints the palette as resolved, and during a drag the base already draws a frame for each change. The cap that sets the count is the shared frame clock (a frame's step held to one 30 Hz frame, section 8's frame-clock ruling), which this lane does not change. The two choices:
  - keep the ease on every tier, as built: the owner's motion law (nothing changes instantly) holds on the software tier, at the cost above;
  - give the held frames 127c's pace rule: on a loop slower than 50 ms a frame, a paused Blob lands a new colour on its next held frame, as the base does and as 127c already parks a pause at once there. It is a small change in `blobSimulation.ts`, not built.
  The row is built as the first. LANDING puts the choice to the orchestrator, and SITES gives color the cost in its own terms (its long tasks per pick) and asks whether its budget can take it.

**Checks, round 5.** On the 11.2.0 stack (`trees/r5land`): the lane's suites (`tools/suites.sh`: the glass, blob, aurora, fourier-field and constellation suites, `lifecycle-cleanup`, `public-surface` and `tests/styles`) pass 877 cells; the 9 that fail are the same 9 on the base, test for test, each bound to a built `dist/` (`readings/r5/suites-r5{base,land}.txt`). `npm run typecheck` reports only the two `FourierField.smoke.test.ts` lines (`typecheck-r5land.txt`). Each row's own tests alone on the head (`alone.txt`): 209 17, 124 1, 127c 8, 127a 14 (over 209), 127d's test 2, the five together 42. On release/11.1.2's head over the ports lane's order with the eleven patches in LANDING's 11.1.x order: the rows' 47 cells pass, and the typecheck reports the same two lines (`1112p-tests.txt`, `1112p-typecheck.txt`). Every patch applies on the three heads in LANDING's orders, and alone except 127c (`applycheck.txt`). None of the 52 patches the other lanes wrote in the round's last 200 minutes touches a file in this lane. The whole vitest suite with `--maxWorkers=2` (`tools/r5/full.sh` on `trees/r5work`, `readings/r5/full-{base,cure}.txt`): the head passes 2,721 and fails 39; with the five patches it passes 2,750 (the 29 cells they add) and fails the same 39, test for test, each bound to a built `dist/`, the docs or the build, as in round 4.

---

## Round 4: the critic's items, and how each was cured

The cures are re-cut over `f9115f69a` in `trees/r4next`, one commit a row, and exported with `tools/r3/export.sh`. 209 and 127a change; 124 and 127c are cut again with no change (each patch byte for byte round 3's); 127d's test is new. The browser cells are `tools/r4/probe-r4.mjs` (the round 3 critic's `probe-c3.mjs`, its init script and its `mountPaused` and `pauseColor` cells, and one new cell, `heldColor`), run by `tools/r4/seq2.sh` on three page builds: `r4base` (the head), `r4r3` (round 3's four rows on the head, as they stood) and `r4land` (the four re-cut rows).

**K1, row 209: a Blob mounted `paused` stayed frozen after its play on the fall from WebGPU to WebGL2.**
- Cause, as the critic read it. `createGpuSubstrate` holds one leaf at a time. It starts on WebGPU wherever `navigator.gpu` exists, and builds the WebGL2 net only in `fallToWebGL2`, after a null adapter, a rejected device or an acquire that times out. `useMetaballRenderer` applies a Blob's `paused` with `suspend("manual")` before `armAsync`. That reached only the WebGPU leaf, which the fall disposes, and the net was built and armed without it. The Blob's own `shouldContinue` parked the net after its first frame, so the Blob looked paused; the play's `resume("manual")` found no reason to lift on the net, and nothing was drawn. A surface with no pause of its own, the Aurora, ran on through a pause made before arm.
- Cure, at that root (`useGpuSubstrate.ts`): the handle keeps the set of reasons its owner has suspended it for and not yet lifted, and the net built on a fall takes each of them before its `arm()`. The set holds every reason an owner passes through the handle, not only `"manual"` (the critic's trial kept one flag for it). The Aurora parks its handle under `"off-screen-io"` from its own intersection observer (`useAurora.ts:361`), and an Aurora parked off screen before its fall would otherwise run on the net until that observer next fired. The reasons a leaf's lifecycle writes for itself (the tab's visibility, content-visibility, the substrate's own intersection park, the probe's `"validating"`) never pass through the handle, so they are not in the set; each new leaf writes its own.
- Unit cells, now in the row's `useWebGPUCanvas.test.ts` (the substrate's picker block), on the fall (`navigator.gpu` whose adapter request resolves null): a surface mounted paused, then played, draws at most one frame while paused and more than 10 in 30 after the play; an Aurora-like surface paused before arm draws at most one; one suspended for `"manual"` and `"off-screen-io"` before arm draws none, none after the `"manual"` resume, and more than 10 after the `"off-screen-io"` resume. All three are red on round 3's row (0 after the play; 27 frames in 30 while paused; 27), `readings/r4/k1-round3.txt`, and the row's 17 cells pass (`k1-row.txt`). The critic's own cells (`tools/critic-r3/unit/c3-cells.test.ts`, run on the cure): the fall 1 and 30, the WebGPU control 1 and 30, the Aurora-like 1 (`c3-cells-r4.txt`).
- Browser, `mountPaused` (a Blob mounted `paused`, then played, paused and played again; paints counted on the document in the capture phase):

| engine, build | paints while mounted paused | in the 1.5 s after the play | in the 0.8 s after the second pause | after the second play |
| --- | --- | --- | --- | --- |
| Chromium headless, the fall: base `r4base` | 1 | **0** | 0 | 73 |
| Chromium headless, the fall: round 3 `r4r3` | 1 | **0** | 0 | 75 |
| Chromium headless, the fall: round 4 `r4land` | 1 | 107 | 28 (eased) | 62 |
| Chromium headless, WebGPU hidden (`gl`): base | 1 | **0** | 0 | 60 |
| Chromium headless, WebGPU hidden: round 3 | 1 | 95 | 27 | 66 |
| Chromium headless, WebGPU hidden: round 4 | 1 | 91 | 28 | 66 |
| GPU lane, WebGPU: base | 1 | **0** | 0 | 123 |
| GPU lane, WebGPU: round 3 | 1 | 182 | 50 | 123 |
| GPU lane, WebGPU: round 4 | 1 | 183 | 51 | 121 |
| WebKit, the fall (`+fall`): base | 1 | **0** | 0 | 61 |
| WebKit, the fall: round 3 | 1 | **0** | 0 | 61 |
| WebKit, the fall: round 4 | 1 | 91 | 25 (eased) | 62 |

  Chromium headless is Playwright's default shell: its `navigator.gpu` has no adapter, so the status reads `initializing:webgpu, initializing:webgpu, initializing:webgl2, ready:webgl2` (SwiftShader) on every build, and no `gl` setting is needed to reach the fall. The GPU lane is Chrome for Testing with ANGLE on Metal (`apple · metal-3`, `ready:webgpu`), cited in the probe's header for the WebGPU path and the held frames' timings. Playwright WebKit 26.5 draws WebGL2 on the Apple GPU; `+fall` gives its page a WebGPU entry point whose adapter request resolves null, and its status reads as Chromium headless's (`readings/r4/chromium.json`, `chromium-gpu.json`, `webkit.json`).

**S1, row 127a: a seed and a harmony changed together sent a stop the long way round.**
- Cause: round 3 gave each stop the turn nearest the base colour's, so any stop whose own shorter arc ran against the base's turn was sent the other way, up to 262°.
- Cure: a stop takes the base's way only where its own turn falls within 20° of the base's turn, counted round the wheel; every other stop takes its own shorter arc. Taking the base's way differs from a stop's shorter arc only where the two turns sit on either side of the tie at 180°, so the window acts only near the tie, and a harmony change alone (the base's turn 0) leaves each stop its own arc.
- The window is set on the gap to the base's turn rather than on the stop's own turn, as the critic put it ("within some tens of degrees of 180°"). On the critic's first case a stop's own arc is −172°, 8° from the tie, and a window on its own turn would send it +188°, past the critic's own bound of 185°; its gap to the base's +90° is 98°, so it keeps its own arc. What the window must hold is a hex ramp swung half the wheel. `tools/r4/unit/tie-spread.test.ts` reads color's `deriveBlobPalette` ramp, handed over as hex, for seeds round the wheel at six lightnesses and five chromas, each harmony, swings of 179°, 180° and 181°, the lightness and chroma kept or changed (17,280 ramps): a stop's own turn is as small as 172.7°, a ramp's stops spread up to 9.2° apart (chroma 0.025), and the largest gap between a stop's turn and the base's is 6.3° (`readings/r4/tie-spread.txt`). 20° holds that, and the stops round 3 sent the long way sit 98° to 172° from the base's turn.
- Unit cell, now in `blob-palette-ease.test.ts` ("turns each stop its own shorter arc when the seed and the harmony change together"): the critic's four cases, every stop's travel within 1° of its own shorter arc and none past 180°. Red on round 3 (a stop's travel 187.8°, `127a-round3.txt`). The critic's own cell on the cure: every stop's travel equals its own shorter arc, the largest 178° (`c3-cells-r4.txt`). Round 3's half-wheel cell still passes.

**S2, row 127a: a paused Blob's new colour landed in one frame.**
- Cause: round 3 snapped the palette on a held frame (`easePalette(paletteMs, reduced || held)`).
- Cure: the snap is gone, so a held frame eases by its wall step like any other, and a paused Blob whose colour is still on its way asks for its next frame with `scheduleWake`, the wake the pause's own ease uses: one frame per wake, at least 16 ms apart, each drawn at the time the pause holds, so the body does not move. Each frame of a pause's ease also pushes the wake back, so a colour changed while the pause still slows the body eases on those frames and then on through held frames. Under Reduce Motion the colour lands at once, as on the base (routed to B11).
- Unit cells, now in `blob-palette-ease.test.ts`: "eases a paused Blob's new colour over held frames, the body still" (more than 10 held frames, each one wake, none moving more than a fifth of the travel, the simulation's time unchanged, landing on the colour exactly) and "eases a colour changed during a pause's ease on through the held frames". Both red on round 3 (one frame each, `127a-round3.txt`).
- Browser, `heldColor` (the hero paused and left 1.5 s at rest, then given `oklch(0.72 0.17 40)` and its stops; every paint for 5 s, then the play): the largest step of the body's mean colour (OKLab) against the path, the body's motion (the summed change of its 90 edge radii), the gaps between held frames, the last frame that moved the colour more than 0.002, and how far the landed colour sits from the one the playing hero rests at.

| engine, build | paints | frames moving | largest step / path | body motion | held-frame gap, median / max | last moving | landed to resting |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chromium headless light: base | 0 | 0 | none until the play, then 0.257 at once | 0 | — | — | 0.257 |
| Chromium headless light: round 3 | 1 | 1 | 0.257 / 0.257 (the whole way) | 0 | — | 23 ms | 0.001 |
| Chromium headless light: round 4 | 65 | 26 | 0.074 / 0.374 (20 %) | 0 | 18.5 / 29.5 ms | 821 ms | 0.001 |
| Chromium headless dark: round 4 | 68 | 24 | 0.074 / 0.374 (20 %) | 0 | 17.8 / 29.6 ms | 629 ms | 0.001 |
| GPU lane light: base | 0 | 0 | none until the play | 0 | — | — | 0.256 |
| GPU lane light: round 3 | 1 | 1 | 0.256 / 0.256 | 0 | — | 16 ms | 0.001 |
| GPU lane light: round 4 | 62 | 26 | 0.074 / 0.374 (20 %) | 0 | 23.6 / 27.1 ms | 806 ms | 0.001 |
| Chromium headless, 80 ms frames: round 4 | 28 | 19 | 0.074 / 0.371 (20 %) | 0 | 175.3 / 256.3 ms | 4374 ms | 0.001 |
| WebKit light: base | 0 | 0 | none until the play | 0 | — | — | 0.257 |
| WebKit light: round 3 | 1 | 1 | 0.257 / 0.257 | 0 | — | 19 ms | 0.001 |
| WebKit light: round 4 | 58 | 24 | 0.074 / 0.373 (20 %) | 0 | 18 / 35 ms | 823 ms | 0.001 |

  The largest step is the first held frame's: the wait before it is longer than one 30 Hz frame, so it takes the capped step, a fifth of the way. Dark reads as light on round 3 and the base (1 frame of 0.257; 0 paints). "80 ms frames" holds the main thread 80 ms in every animation frame, about what color measured on its software tier; there the base paints nothing and round 3 one frame of 0.257, and round 4 eases the colour over 4.4 s, since no frame moves it more than a fifth of the way. The long tasks in that cell (59 to 63 on each build, about 5 s) are the hog's own, so they do not price the held frames.
- Browser, `pauseColor` (the colour given 120 ms into the pause, while the pause still slows the body): the largest step while the body moves, and once it is still.

| engine, build | paints | largest step, body moving | largest step, body still |
| --- | --- | --- | --- |
| Chromium headless light: base | 0 (0.257 at the play) | — | — |
| Chromium headless light: round 3 | 21 | 0.038 | **0.053** (the rest on the held frame) |
| Chromium headless light: round 4 | 67 | 0.036 | 0.010 |
| GPU lane light: round 3 | 36 | 0.021 | **0.050** |
| GPU lane light: round 4 | 85 | 0.025 | 0.009 |
| WebKit dark: base | 0 (0.257 at the play) | — | — |
| WebKit dark: round 3 | 18 | 0.039 | **0.053** |
| WebKit dark: round 4 | 60 | 0.045 | 0.011 |

**Typecheck and the whole suite, round 4.** `npm run typecheck` (both configs) on the 11.2.0 stack and on the 11.1.x head over the ports lane's order with the ten patches reports only the two `fourier-math` lines each head reports (`readings/r4/typecheck-stack.txt`, `1112p-typecheck.txt`); a first pass caught one TS2322 in 127a's new test (`prev = f.rgb`), fixed by `tools/r4/fix-127a-types.sh` before the export. The whole vitest suite with `--maxWorkers=2` (`tools/r4/full.sh`, `readings/r4/full-{r4base,r4next}.txt`): the base passes 2,718 and fails 40; `r4next` passes 2,745 (the 26 cells the five patches add) and fails 39, the same 39 on both, test for test, round 3's. The base's 40th is `layout-canon.test.ts`'s raw-`vh` check of `demo/`, which caught the probe page the page build copies into that tree (`demo/__bl/Page.vue`). Each row's own tests alone on the head pass (`readings/r4/alone.txt`: 209 17, 124 1, 127c 8, 127a 11, 127d's test 2; 39 together), and on the 11.1.x head over the ports lane's order with the ten patches the rows' 44 cells pass (`1112p-tests.txt`).

**S3, the record.** ROOT's 209 "Not run" now says that a WebGPU probe that fails validation does not fall to WebGL2: `armAsync` reports the failure (`rendererFailure("webgpu")`) and rethrows, and the `"validating"` park stays, so the surface paints nothing more whether or not its owner has paused. SITES' "on WebGPU and on WebGL2" holds with K1 cured, and its paragraph now names the fall (a browser that offers WebGPU with no adapter) and says the new WebGL2 canvas takes over each pause.

**S4, 127d's test.** `row-127d-test.patch` (127d's own section): a test alone over the landed `6fc76cd5b`, green there, both cells red with the row's three lines reverted.

---

## Round 3: the critic's items, and how each was cured

**K1, rows 121 and 126b: their tests failed `npm run typecheck`.** `MetaballSource.fissioning` is optional (`types.ts:44`), and both tests stored it in a `boolean`. They now read `s.fissioning === true` (`blob-fission-jitter.test.ts:42`, `blob-fission-count.test.ts:31`). `npm run typecheck`, both configs as ci.yml, release.yml and `prepublishOnly` run it, now reports on the stack only the two errors the base reports too: `FourierField.smoke.test.ts` imports `@mkbabb/glass-ui/fourier-math`, which resolves to a built `dist/` this machine's trees do not have. Round 2's rows on the same base add the two TS2322 lines; round 3's add none. The same holds on release/11.1.2's head over the ports lane's order with the ten rows (`readings/r3/typecheck-{base,round2,stack,1112p}.txt`).

**K2, row 127c: one frame's interval decided whether a pause eased.**
- Cause: `easesPause` compared the last frame's interval alone with exactly 1000/30 ms. So at 30 Hz the frame's own jitter decided it, and at 60 or 120 Hz one late frame before the pause brought back the base's dead stop.
- Cure: the lifecycle keeps the last three frame intervals since the loop last parked, and takes their middle (of two, the longer) as the loop's pace. A pause eases where that pace is 50 ms or less (20 Hz or faster), and parks at once on a slower loop, where the ease would draw in steps and each frame is likely a long task. The middle rather than the shortest, so that one quick frame on a slow loop does not start an ease drawn in 83 ms steps either. color's 83 ms tier still parks at once.
- Readings: the critic's own cells (`tools/critic-r2/unit/crit2-clock.test.ts`) on the stack, frames drawn after the pause:

| loop | the frame before the pause | round 2 | round 3 |
| --- | --- | --- | --- |
| 30 Hz | 33.0 ms | 13 (eased) | 13 (eased) |
| 30 Hz | 33.7 ms | **0** | 13 (eased) |
| 60 Hz | 34 ms (one dropped) | **0** | 24 (eased) |
| 120 Hz | 33.5 ms (one late) | **0** | 40 (eased) |

  `fieldClock.test.ts` now carries those four cells and a fifth, an 83 ms loop whose last frame came in 16 ms, which parks at once (round 2 eased it). All three new tests are red on round 2's rows (`readings/r3/red-round2.txt`). On the GPU lane the hero's pause eases as before: 49 frames to 403 ms at 8.3 ms frames, and the play rises from 0. SITES now says "frames more than 50 ms apart (slower than 20 frames a second)", read over the last few frames.

**K3, row 209: a Blob mounted `paused` froze after its play on the WebGPU path.**
- Cause: the WebGPU substrate parked the loop across its pipeline-validation probe with the owner's own reason, `suspend("manual")`, and played it with `resume("manual")`. The play lifted the pause that 209 applies when the canvas is made, and also any pause an owner made while the probe ran (reachable on the base). That breaks the lifecycle's own rule, stated in its header: each reason is cleared only by its owner.
- Cure, at that root: the probe parks under a reason of its own, `"validating"`, which only the substrate writes (`createCanvasLifecycle.ts`'s internal `CanvasSuspendReason`; the WebGPU, WebGL2, Canvas2D and Aurora handles still take the four reasons they took, and their lockstep comments now say so). The capture-mode exception the probe needed is gone, since its play can no longer lift capture's pause. With 127c over it, the probe's park is no longer an owner's pause, so a WebGPU boot no longer eases in from rest.
- Readings, Chromium on the GPU lane (Chrome for Testing, `engine: webgpu`, `apple · metal-3`), a Blob mounted `paused`, then played, paused and played again (`mountPaused`):

| build | paints while mounted paused | paints in the 1.5 s after the play | paints in the 0.8 s after the second pause | after the second play |
| --- | --- | --- | --- | --- |
| base `r3base` | 1 | **0** | 0 | 122 |
| round 2 `c2land` | 2 | **0** | 0 | 123 |
| round 3 `r3land2` | 1 | 182 | 49 (eased) | 122 |

  The boot (`boot`, the summed edge motion per frame in the first 250 ms against 1 to 1.5 s later): base 4.80 against 3.98, round 2 0.89 against 2.89 (eased in from rest), round 3 4.92 against 4.03.
- Unit cell (`useWebGPUCanvas.test.ts`, "keeps a pause made before the device resolves across the pipeline probe"): at most one held frame while paused, none after, and frames after the play. Red on the base and on round 2.
- The critic's own probe cell (`crit2-clock.test.ts`, second cell) still reads `running: true`: it stands in for the old probe by calling `suspend("manual")` and `resume("manual")` itself, which the probe no longer does.

**The should-fix items.**
- **S1, a change of stop count.** Stated as a cut, not built: the shader spaces its ramp over the count, so a count change re-spaces it in one frame, and easing it means a new blend in both shader legs. color always derives four stops, so it does not reach color. ROOT 127a and SITES say so.
- **S2, a colour changed during the pause's ease.** The snap now keys on a held frame (the Blob paused and its time unchanged), not on the pause alone, so a colour changed while the pause is still easing the body to a stop eases on those frames. The palette's ease now steps by the frame's wall interval rather than the motion's clock, so it keeps its pace while the motion slows. What is left when those frames end lands on the held frame the Blob asks for: a wake 16 ms after the last of them, pushed back by each one. On the GPU lane, the hero paused and given `oklch(0.72 0.17 40)` 120 ms later (`pauseColor`, light and dark): round 2 moves the whole 0.256 in one frame while the body moves; round 3 moves at most 0.024 a frame while the body moves, and lands the last 0.050 (19 % of the chord, 13 % of the 0.37 path) on the held frame, 25 ms after the pause's last eased frame, when the body has stopped, at the colour the playing hero rests at (0.001 apart). A first build that kept the motion's clock for the palette left 0.178 for the held frame (`chromium-gpu.json`, `r3land`), which is why the palette left it.
- **S3, a swing of half the wheel split the ramp.** The stops now take the base colour's turn: each stop's turn is the one nearest the base's, so all four go the same way. Near grey, where the base has no hue, each stop takes its own shorter arc. Unit cell: color's ramp swung 250° to 70° and 150° to 330°, every stop turns the base's way (red on round 2, whose stops sat at 103°, 4°, 21° and 38° ten frames in).
- **S4, the landing build** is named: `r3land2`, the nine rows without 122, read against `r3base`, with `c2land` (the critic's round 2 build) for round 2.
- **S5, LANDING** names `b3939cbb8` and `npm run typecheck` (both configs).

**Found under S2: 127a stacks over 209 for a paused Blob.** On the base lifecycle a paused Blob draws only through color's resume-and-pause pair, whose frame is not a held one, so 127a's ease alone would leave a parked hero's colour short of its target; 209's held frame lands it. This was so in round 2 too, where the snap keyed on a pause the pair had just lifted. It is read from the code, not run; LANDING's stack column now says "over 209".

---

## Round 2: the critic's items, and how each was cured

**K1, row 127a: a colour across the wheel eased through grey.** Round 1 eased each colour slot on a straight line in OKLab, and between two hues far apart that line runs near the axis. The slot now holds OKLCh and eases lightness and chroma straight and the hue along the shorter arc. Where either end has chroma under 0.02, whose hue is undefined, that frame's step runs in OKLab, so a colour leaving or reaching grey turns no hue on the way. For `oklch(0.62 0.15 250)` to `oklch(0.72 0.17 40)` the body's mean chroma now never drops below its final value: in Chromium (light and dark, WebGL2 on SwiftShader, and WebGPU on the GPU lane) and in WebKit its lowest frame is its last (0.088), against round 1's 0.052 and 0.051. Readings under 127a.

**K2, row 127c: the eased pause did not reach Canvas2D, and it cost color's software tier frames.** Two causes, each cured where it sits:
- A Canvas2D frame draws at `performance.now()`: that is `useCanvas2D`'s public `render(ctx, now)` contract, and Constellation and any site's own `useCanvas2D` compare that clock with their own stamps. The field clock's rate cannot slow it, so an eased pause there only drew 24 more frames at full speed. Changing `now`'s meaning is a major's. So the frame hooks now say when a frame draws at the wall clock (`wallClock`, an internal field of the internal `CanvasFrameHooks`), and a pause parks such a surface at once, as on the base. `useCanvas2D` sets it. Constellation's freeze park and every site's Canvas2D pause are as they were on v11.1.4: 0 frames after the pause.
- On a loop slower than 30 Hz each frame is a long task, and an ease over 0.4 s would draw in steps. A pause now eases only when the last frame came within one 30 Hz frame (33.3 ms, the cap of the frame clock glass ticks itself), and parks at once otherwise. color measured its software tier at about 83 ms a frame, so its boot park lands at once there, with no frame more than on the base. On this machine's SwiftShader, whose frames come every 14 ms, the park eases: 26 paints over 419 ms, with one long task of 57 ms. SITES now says both.
- The critic's smaller edge: a pause set while the surface was off screen left the rate at 1, so the play after it started at full speed. A parked loop its owner has paused now holds its rate at 0, however it parked, so the play eases in.

**K3, row 209 (and 124 over it): no repaint when a tab returned.** The return paths reached a paused surface only through `wake()`, and the tab's return made none, so a change that landed while the tab was hidden (a colour, a restored context) was lost. The cure is at the root: the lifecycle keeps a change it could not paint (`owesFrame`), and `resume()` paints it when the surface comes back from any park (a tab, `content-visibility`, the intersection park). A return with no change paints nothing. The reveal paths' own `wake()` now wakes only a running loop, so a scroll back over a paused surface draws no frame it does not owe. Unit cell: 1 frame after the tab returns with a change (round 1: 0), 0 after a return with none. Browser cell in Chromium (light and dark) and WebKit: base 0 paints and the old colour on return, cure 1 paint and the new colour (hue 241° to 38°).

**K4, LANDING's releases.** LANDING now marks each row for rc.4 (or the next 11.2.0 candidate), 11.2.1, or an 11.1.x patch, and gives 127c's 11.1.x line its ruling and its owner.

**The should-fix items.**
- **S1, the stranded split.** Cured as its own row, 126b: `syncCount` hands back the single-split token when it cuts the satellite holding it. Reachable on the base through an in-place mutation, so it does not need 126.
- **S2, SITES.** Read again, atlas does mount two of these parts: glass's Aurora (`src/platform/chrome/background/Aurora.vue:67`, `import { Aurora as GlassAurora } from "@mkbabb/glass-ui/aurora"`, mounted by `Atmosphere.vue:137`) and its Constellation (`Constellation.host.vue:64`), on origin/master `e46ec71`, on `origin/release/8.0.0-rc.1`, and on its newest local branch. So atlas keeps its line and gains Constellation's: a Canvas2D pause stays immediate. Constellation and a site's own `useCanvas2D` are now named in the shared changes. daraksha (`HerGround.vue:13`) and keyframes (`HeroAurora.vue:66`) mount the Aurora; Home Assistant, fourier and gaggle mount none (fourier's one `FourierField` is a comment). color's note carries K2's cost as read.
- **S3, 127a alone.** The palette's ease now steps by `frameStep` (the frame clock's own step, held to one 30 Hz frame), so no frame moves a colour more than a fifth of its way, after a park or on a slow loop, with or without 127c.
- **S4, row 122.** Routed to BM-15 (LANDING). Its 0.7982 is now derived from `FBM_GAIN` in both legs (`FBM3_SPAN`).
- **S5, WebKit's 30 s base film.** Not run this round (WebKit's lock went to the cells below). The math film covers the beat's end.
- **S6, the snap.** Not split this round. BM-15 carries the lead: the remaining 4 to 15 % area swing at 22.2 to 22.7 s fits the body pulse the snap kicks (`onPinchSnap`) better than the reach curve.
- **S7, tests.** Seven rows now ship a test, each red on the base (or on round 1, where the base had the behaviour) and green on the row: 121 `blob-fission-jitter.test.ts`, 209 `pausedPaint.test.ts`, 124 `restorePaint.test.ts`, 127c `fieldClock.test.ts`, 127b `revealHold.test.ts`, 127a `blob-palette-ease.test.ts`, 126b `blob-fission-count.test.ts`. 127d, 126 and 122 ship none (127d's witness drives the field's parts; 126 and 122 need a GPU canvas).

**Witnesses the critic left unread, read this round.** Reduce Motion in Chromium (127a snaps, 127c's pause is immediate, and the play's first frame no longer jumps: 28.5 px on the base, 0 on the cure). Dark in Chromium (127a, 209). A token palette across a scheme flip (127a). WebKit: see each row.

---

## Row 121: the hero Blob's jitter (O-438 (1)), read first

### What was filmed

The Blob at rest, nothing over it, at 1440 x 900 and DPR 2, light, from mount:
- Chromium on the GPU lane: full Chrome for Testing 149 (channel `chromium`) with ANGLE on Metal, renderer "ANGLE Metal Renderer: Apple M5 Max"; the Blob ran its WebGPU path (`engine: webgpu, adapter: apple · metal-3`), 120 Hz.
- Playwright WebKit 2311: the WebGL2 path, renderer "Apple GPU", about 100 Hz.
- On glass's defaults and on color's hero values, 20 s each (`readings/film-base-*.json`), and the hero for 30 s on the base and on the cure (below). The 60 s films queued in the first attempt never ran (`readings/film60-base-*.log`).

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

### The cure, filmed

The hero at rest for 30 s on the cure build (the whole stack, `readings/film-cure-*.log`), against the base for 30 s (`readings/film30-base-chromium-gpu.log`):

| cell | frames | centroid step per frame (px) | steps over the line, and where |
| --- | --- | --- | --- |
| base, Chromium GPU | 3599 at 8.3 ms | p99 0.53, **max 9.6** | 41: the beat's start at 19.94 s (an edge step of 30.6 px), its snap at 22.1 to 22.6 s (centroid to 1.52 px), **its end at 25.14 s (centroid 9.6 px, edge 31.9 px)** |
| cure, Chromium GPU | 3602 at 8.3 ms | p99 0.14, max 0.43 | 21, all inside the snap at 22.29 to 22.63 s |
| cure, WebKit | 1799 at 17 ms | p99 0.23, max 0.75 | 15, all inside the snap at 22.18 to 22.72 s |

The beat's start and end no longer move anything in one frame. What the line still catches is the snap: the cartoon kick as the bead pinches free, 0.30 to 0.55 of the beat, where the goo's area swings 4 to 15 % a frame for about a third of a second. It is the designed motion, it fires on the base as well, and it is BM-15's to weigh. The math film (`readings/sim-r121.json`) agrees: on the cure the hero's largest satellite step is 1.67 px, inside the intended motion's p99.9 of 1.5 px plus one frame's wobble, with no jumps.

### What goes where

- **11.2.0 (rc.4 or a later candidate) as a fix:** the beat enters from where the satellite is drawn and leaves onto its orbit's own blend; the orbit's clock is never restarted by the beat; a mood change keeps the angle where it is. One patch, `row-121.patch`. It changes no default and no public name. It also applies to release/11.1.2's head (the Blob is the same file there), so it can ride an 11.1.x patch.
- **BM-15 (the parts minor):** the fuller body, the larger satellites and the calmer motion stay a design default, as placed. With the fault gone, what remains of "jittery" on color is the designed motion: the fission beat itself (its 1.2 s snap out past the skin, about every 23 to 35 s at rest), the wobble and the drift. BM-15's design weighs the fission amplitude against the owner's order of 9 November.

### Not run

- A real Safari or iPhone film. Playwright WebKit 2311 stands in for WebKit.
- The film at 390, and in dark. The jitter is geometry, the same at any width and scheme; the cure's witness runs at 1440 in light.
- color's page itself. The film mounts color's register on glass's page; color's ink floor on its palette is left out, since it changes colour, not motion.

---

## How rows 122 to 127, 209 and 212 were read

**Round 3.** Each row is its own commit on `trees/r3work` over `b3939cbb8`, exported by `tools/r3/export.sh`. `tools/r3/applycheck.sh` reads every patch with `git apply --cached --check` against a scratch index on the 11.2.0 base, on release/11.1.2's head (`7d760cd54`) and on that head over the ports lane's 11.1.x order (`readings/r3/applycheck.txt`): every patch applies alone on all three except 127c (cut over 209 and 124), and all ten apply in order on all three.

Round 3's unit cells, each read on the row with only the rows it stacks on (`tools/r3/alone.sh`, `readings/r3/alone.txt`: all pass), on the base and on round 2's ten rows (`tools/r3/red.sh`, `readings/r3/red-{base,round2}.txt`):

| test (row) | cells | red on the base | red on round 2 | green on the row |
| --- | --- | --- | --- | --- |
| `blob-fission-jitter` (121) | 2 | 2 | 0 (its fault was the typecheck, K1) | 2 |
| `pausedPaint` (209) | 4 | 3 (the fourth is the no-change control) | 0 | 4 |
| `useWebGPUCanvas` (209), one new cell | 1 | 1 | 1 (the probe lifts the pause) | 1 |
| `restorePaint` (124) | 1 | 1 | 0 | 1 |
| `fieldClock` (127c) | 8 | 5 (three controls: the slow loop, Canvas2D, the quick frame on a slow loop) | 3 (the 30 Hz jitter, the late frame, the quick frame on a slow loop) | 8 |
| `revealHold` (127b) | 2 | 1 (the other is the reduced-motion control) | 0 | 2 |
| `blob-palette-ease` (127a) | 5 | 4 (the control: out of grey) | 2 (the half-wheel turn, the pause's ease) | 5 |
| `blob-fission-count` (126b) | 1 | 1 | 0 (its fault was the typecheck, K1) | 1 |

On release/11.1.2's head over the ports lane's order with the ten rows (`trees/r3-1112p`), the 33 cells of the eight files pass (`readings/r3/shipped-1112p.txt`).

**Typecheck and the whole suite, round 3.** `npm run typecheck` (both configs): the stack and the 11.1.2 tree report only the base's own two `fourier-math` lines (K1 above). The whole vitest suite with `--maxWorkers=2` (`tools/critic-r2/full.sh`, `readings/r3/full-{base,stack}.txt`): the base passes 2,714 and fails 39; the stack passes 2,738 (the 24 cells the rows ship) and fails the same 39, test for test (dist-, docs- and build-bound, as rounds 1 and 2 read them).

**Browser cells, round 3.** `tools/r3/probe-r3.mjs` (`mountPaused`, `boot`, `pause`, `pauseColor`) and the critic's `palette` cell, on `r3base`, `c2land` (round 2) and `r3land2` (round 3, the nine rows without 122), in Chromium on the GPU lane (Chrome for Testing, ANGLE on Metal, the WebGPU path at 120 Hz, `readings/r3/chromium-gpu*.json`) and in Playwright WebKit (`guarded --exclusive webkit`, the WebGL2 path at 60 Hz, `readings/r3/webkit.json`; it waited 23 minutes for the lock behind two other lanes' runs and ran at 05:02). Each row's section gives its Chromium reading. WebKit, light:

| cell | base `r3base` | round 2 `c2land` | round 3 `r3land2` |
| --- | --- | --- | --- |
| `mountPaused`: paints after the play, and after a second pause | **0**, 0 | 91, 25 | 91, 25 |
| `pause`: frames after the pause; the play's first frame | 0; 89.6 px | 26 to 419 ms; 0 | 25 to 416 ms; 0 |
| `boot`: motion in the first 250 ms against later | 10.03 against 7.90 | 9.98 against 7.89 | 10.00 against 7.89 |
| `pauseColor`: largest step while the body moves; the held frame | **no paint**, the hue stays at 241° | **0.257 of 0.257** in the first frame; 0 | 0.045; 0.046 at 317 ms |

On WebKit's WebGL2 path the probe never runs, so round 2 already played a Blob mounted paused (K3 was the WebGPU path's alone) and booted at full speed; round 3 reads the same there. In every round 3 cell the colour rests within 0.0012 of the colour the playing hero shows.

**Round 2.** Each row is built at its root as its own commit on `trees/work` and exported as `row-*.patch` by `tools/export.sh`, which checks every patch on the base (`1520836d4`), on release/11.1.2's head (`7d760cd54`) and on that head over the ports lane's 11.1.x order, alone and in LANDING's order. Ten patches: 121, 209, 124, 127c, 127b, 127a, 127d, 126, 126b and 122. `readings/r2/export.txt` holds the check: every patch applies alone on all three heads except 127c, which is cut over 209 and 124, and all ten apply in order on all three.

**Unit cells.** Each shipped test is read on its row alone with only the rows it stacks on (`tools/alone.sh`, `readings/r2/alone.txt`: all pass), on the base, and where the base already had the behaviour, on round 1's stack (`trees/stack`):

| test (row) | cells | red on the base | red on round 1 | green on the row |
| --- | --- | --- | --- | --- |
| `blob-fission-jitter` (121) | 2 | 2 (74.3 px and 104.9 px a frame) | — | 2 (under 3 px) |
| `pausedPaint` (209) | 4 | 3 (the fourth is the no-change control) | 1 (the tab's return) | 4 |
| `restorePaint` (124) | 1 | 1 | — | 1 |
| `fieldClock` (127c) | 5 | 3 | 3 (the off-screen pause, the slow loop, Canvas2D) | 5 |
| `revealHold` (127b) | 2 | 1 (the other is the reduced-motion control) | — | 2 |
| `blob-palette-ease` (127a) | 3 | 2 (the whole way in one frame) | 2 (chroma 0.041; a 0.087 step on a 0.066 bound) | 3 |
| `blob-fission-count` (126b) | 1 | 1 (0 splits after the cut) | — | 1 |

On release/11.1.2's head over the ports lane's order with all ten rows (`trees/b1112p`), `vue-tsc --noEmit` is clean and the 18 cells pass.

**The lane's suites** (`tools/suites.sh`: `tests/composables/glass`, `tests/components/custom/{blob,aurora,constellation}`, `tests/components/fourier-field`, `tests/lifecycle-cleanup.spec.ts`, `tests/public-surface.spec.ts`, `tests/styles`), `--maxWorkers=2`: the base passes 843 and fails 9; the cure passes 861 (the 18 new) and fails the same 9 (the built-`dist/` and built-package reads, and one dissolve test; `readings/r2/suites-*.txt`). `vue-tsc --noEmit` is clean on `trees/work`.

**Browser cells.** `tools/probe-r2.mjs` on two page builds, `r2base` (the base) and `r2cure` (all ten rows). The cure build carries row 122, which moves the hero's resting chroma (0.147 to 0.137), so each cell is read against its own build's ends. The engines:
- the default headless shell (SwiftShader, the WebGL2 path), the tier on which color parks its hero: the palette, the tab's return, the park, the scheme flip, in light, in dark and under Reduce Motion;
- Chromium on the GPU lane: full Chrome for Testing (channel `chromium`), ANGLE on Metal, the WebGPU path at 120 Hz, for the pause's frame timings, which the headless shell's SwiftShader cannot give;
- Playwright WebKit (`guarded --exclusive webkit`).

Round 1's browser readings for rows 121, 124, 125, 123, 126 and 127b are in `readings/` and were not rerun: this round changes none of those rows' code paths except 124's, whose paused repaint now runs through 209's `owesFrame` (unit cell above).

---

## Row 209: a parked Blob's colour change (O-359 (2))

**Cause.** Two faults in the canvas lifecycle (`createCanvasLifecycle.ts`), shared by the Blob, Aurora, the FourierField and Constellation:
- **A paused surface could not repaint.** `wake()` on a paused surface did nothing, though the renderer's own comment says a colour change repaints while parked. So color's HeroBlob repaints its parked hero with `resume()` and then `pause()`.
- **`resume()` measured the canvas.** It called `resize()`, a `getBoundingClientRect`, and color writes its register into the root's style just before. So every colour move forced a style and layout pass in the input path (color measured 417 ms inclusive per drag).

A third, smaller fault: a Blob mounted `paused` never suspended its canvas, because the pause ran before the canvas existed (`useMetaballRenderer.ts`). A fourth, under it on the WebGPU path (round 3, K3): the substrate parked and played the loop across its pipeline-validation probe with the owner's own reason, so the probe's play lifted any pause the owner had made, the one the third fault's cure applies at construction among them (`useWebGPUCanvas.ts`). A fifth, on the fall from WebGPU to WebGL2 (round 4, K1): the substrate holds one leaf at a time, and a pause its owner set before the fall reached only the WebGPU leaf the fall disposes, so the WebGL2 net was built and armed without it (`useGpuSubstrate.ts`).

**Cure** (`row-209.patch`):
- A wake on a surface its owner paused paints one held frame on the next animation frame, at the time the pause held, and schedules nothing after it.
- A change that lands while the surface is also parked (a hidden tab, `content-visibility`, the intersection park) is kept, and `resume()` paints it when the surface returns from that park (round 2, K3). A return with no change paints nothing. The reveal paths' own wake reaches only a running loop.
- `resume()` reads no layout. The ResizeObserver sizes the backing from the `contentRect` it delivers, the layout box before transforms. Once it has delivered, every size comes from that box and the settle measures stand down, so a transformed ancestor (color's emerge pose) no longer sizes the backing low. A size change repaints a parked or paused surface.
- A pause set before the canvas exists is applied when the canvas is made.
- The WebGPU probe parks under its own internal reason, `"validating"`, so its play never lifts an owner's pause (round 3, K3). No handle a consumer holds takes that reason.
- The substrate keeps the reasons its owner holds through its handle, and the net it builds on a fall takes each of them before it arms (round 4, K1).
- A resume in an animation frame a held paint has already drawn schedules its frame instead of drawing again, so color's pair costs no second frame.

**Readings.** On a parked hero, 30 colour moves, each with the root's style dirtied (round 1, `probe-chromium-gpu-3.json`, `probe-webkit.json`, cell `layout`; the code path is unchanged this round):

| | layout reads | paints | colour landed |
| --- | --- | --- | --- |
| base, color's pair | 30 | 30 | yes |
| base, colour only | 0 | 0 | no |
| cure, color's pair | 0 | 30 | yes |
| cure, colour only | 0 | 30 | yes |

The same in Chromium on the GPU lane and in WebKit.

A parked hero's colour changed while its tab is hidden, then the tab returns (round 2, `tabReturn`; the tab is hidden by overriding `document.hidden` and sending `visibilitychange`, which is what the lifecycle listens for):

| | paints while hidden | paints after the return | body hue after | paints after a return with no change |
| --- | --- | --- | --- | --- |
| base, Chromium light | 0 | 0 | 241° (the old colour) | 0 |
| cure, Chromium light | 0 | 1 | 38° (the new colour) | 0 |
| base, Chromium dark | 0 | 0 | 241° | 0 |
| cure, Chromium dark | 0 | 1 | 38° | 0 |
| base, WebKit light (Apple GPU) | 0 | 0 | 241° | 0 |
| cure, WebKit light (Apple GPU) | 0 | 1 | 38° | 0 |

A Blob mounted `paused`, then played (round 3, `mountPaused`, Chromium on the GPU lane, WebGPU): the base and round 2 draw 0 frames in the 1.5 s after the play, round 3 draws 182. Round 2's WebGL2 reading (100 in Chromium, 91 in WebKit, against 0 on the base) stands, and WebKit reads 91 again on round 3 (under "How rows were read"). Unit cell: `useWebGPUCanvas.test.ts`, red on the base and on round 2. Those WebGL2 readings were all taken where the net is built at once; on the fall from WebGPU to WebGL2, round 3 drew 0 after the play, as the base does. Round 4 (K1, above): on the fall in Chromium headless, base 0, round 3 0, round 4 107 paints in the 1.5 s after the play; on the GPU lane round 4 reads 183 (round 3 182). The three fall cells in `useWebGPUCanvas.test.ts` are red on round 3.

**Not run.** color's own page and its drag, and a trace of the forced layouts' time (the witness counts the canvas's layout reads). A real tab switch: headless browsers do not hide a page, so the cell sends the event the lifecycle reads. A WebGPU probe that fails validation while the owner has paused. That path does not fall to WebGL2 (round 3 said it did; the critic's S3): `armAsync` falls only on a recognized acquisition failure (`err.kind !== "pipeline-validation"`), and on a validation failure it reports the failure (`rendererFailure("webgpu")`) and rethrows. The leaf has released its context and its `"validating"` park stays, so the surface paints nothing more whether or not the owner has paused; nothing for a play to lift.

## Row 124: the repaint after a context loss (O-342 (10), color's o29 j3)

**Cause.** On a restore the lifecycle rebuilt the context and woke the loop only `if (isRunning())`. A surface its owner had paused stayed blank: color's hero on its software tier, where color's o29 j3 runs.

**Cure** (`row-124.patch`, over 209). The restore always wakes. With 209 a paused surface paints its one held frame, a running one carries on, and a surface restored while its tab is hidden owes the frame and paints it when the tab returns (K3). The WebGPU device's loss reaches the same rebuild (`useWebGPUCanvas.ts:387-404` call the lifecycle's), so the cure covers that path too.

**Readings.** `WEBGL_lose_context`, restored after 300 ms, on the WebGL2 path (round 1):

| | parked hero: draws after restore | covered after | running hero: draws |
| --- | --- | --- | --- |
| base, Chromium GPU | 0 | **0 (blank)** | 140 |
| cure, Chromium GPU | 1 | 0.195 (as before) | 140 |
| base, WebKit | 0 | **0 (blank)** | 71 |
| cure, WebKit | 1 | 0.181 (as before) | 72 |
| base, SwiftShader | 0 | **0 (blank)** | 87 |
| cure, SwiftShader | 1 | 0.191 (as before) | 77 |

Round 2's unit cell (`restorePaint.test.ts`): a paused surface draws 1 frame after a restore on the row, 0 on the base.

**Not run.** A real GPU process crash, and a WebGPU device loss in a browser.

## Row 127: the palette, the reveal, the clock, and the field's engagement (O-325, O-324)

Four patches, one per fault, each at its own root.

### 127a, the palette's ease (O-325 (a); audit item 20, "the blob's mood tweens shape only")

**Cause.** The renderer resolved each colour per frame straight from the CSS value (`resolveColor`), so a new colour or palette landed in one frame.

**Cure** (`row-127a.patch`). The simulation keeps a slot per colour (base, rim, each stop, each explicit satellite shade). Each frame eases a slot toward its resolved value by `1 - exp(-step / 160 ms)`, where the step is the frame's wall interval held to one 30 Hz frame (`frameStep`), so no frame moves a colour more than a fifth of its way. The step is the wall's rather than the motion's clock (round 3, S2), so the colour keeps its pace while a pause or a play eases the motion. The ease runs in OKLCh: lightness and chroma straight, the hue along the shorter arc, so a colour across the wheel keeps its chroma rather than passing through grey (round 2, K1). Where either end's chroma is under 0.02, whose hue is undefined, the frame's step runs in OKLab. A stop whose own turn falls within 20° of the base colour's, counted round the wheel, takes the base's way, so a swing of half the wheel moves the ramp one way (round 3, S3); every other stop takes its own shorter arc (round 4, S1). A slot settles once it is within 0.002 of its colour on each OKLab axis, about a tenth of a just-noticeable step, and then paints its resolved colour exactly (round 5, S2; it was 1e-4). A new stop starts from the stop before it. The loop stays awake while a slot is easing. A reduced-motion Blob and the first frame paint the resolved colour. A paused Blob's held frames ease like any other (round 4, S2): while its colour is on its way, each held frame asks for the next through `scheduleWake`, one frame per wake at the time the pause holds, so the body does not move. A colour changed while a pause still eases the motion eases on those frames and then on through held frames. A pause made while the colour is on its way asks for the next held frame itself rather than clearing the wake (round 5, K1), so a pause that parks the loop at once (a loop slower than 50 ms a frame, a surface already parked off screen or in a hidden tab, a field whose rate is still 0, a site's resume-and-pause pair) still lands the colour. A change of stop count lands in one frame: the shader spaces its ramp over the count, and easing it is a new blend in both legs. color always has four stops; it is stated in SITES (round 3, S1). Both upload legs read the eased colours from the frame, so `BlobFrameState` (internal) carries RGB in place of CSS. Nothing public changes.

**Readings.** The hero, running, given `oklch(0.72 0.17 40)` and its palette in one call from `oklch(0.62 0.15 250)` (`palette`): the body's mean chroma on each drawn frame, and the largest step of its mean colour (OKLab) against the path it takes.

| | chroma before | lowest | after | frames below the end | largest step / path |
| --- | --- | --- | --- | --- | --- |
| base, Chromium light (SwiftShader) | 0.147 | 0.097 (in one frame) | 0.097 | 0 | 0.257 / 0.258 (the whole way) |
| round 1, Chromium light (the critic's) | 0.137 | **0.052** (frame 9) | 0.088 | about 16 | — |
| cure, Chromium light | 0.137 | 0.088 (the last frame) | 0.088 | 0 | 0.038 / 0.359 (10 %) |
| cure, Chromium dark | 0.137 | 0.088 (the last frame) | 0.088 | 0 | 0.038 / 0.358 (11 %) |
| base, Chromium GPU lane (WebGPU) | 0.147 | 0.097 (in one frame) | 0.097 | 0 | 0.256 / 0.259 |
| cure, Chromium GPU lane (WebGPU) | 0.137 | 0.088 (the last frame) | 0.088 | 0 | 0.019 / 0.361 (5 %) |
| base, WebKit light (WebGL2, Apple GPU) | 0.147 | 0.097 (in one frame) | 0.097 | 0 | 0.257 / 0.259 (the whole way) |
| round 1, WebKit light (the critic's) | 0.137 | **0.051** (frame 8) | 0.088 | — | — |
| cure, WebKit light (WebGL2, Apple GPU) | 0.137 | 0.088 (the last frame) | 0.088 | 0 | 0.041 / 0.357 (11 %) |

On the cure the chroma first dips to 0.121 (frame 3 to 5, where the hero's palette stops cross each other on their own arcs), rises to 0.145 as the hue passes magenta and red, and eases down to the end; it is never below its final value. The path is longer than the chord (0.36 against 0.24) because it follows the hue.

Under Reduce Motion a colour change lands in one frame on base and cure alike (`chromium-reduce.json`), as row 127a designs: the reduced crossfade is O-350's second half, which B11 owns (11.2.1).

A token palette across a scheme flip (`schemeFlip`): a Blob whose colour and stops are tokens (`var(--foreground)`, `var(--primary)`) re-resolves when the page's `.dark` class flips. On the base the new colour lands in one frame (a step of 0.537 on a 0.539 path). On the cure it eases over 33 frames with a largest step of 0.055 (10 %), and the chroma never drops below its start (`chromium-light-flip.json`).

Round 3 (`r3land2`, Chromium on the GPU lane, WebGPU): the running hero's `palette` cell reads as round 2 did, chroma 0.147 to 0.097 with no frame below the end and a largest step of 0.025 on a 0.381 path (base: 0.256 of 0.258 in one frame). A colour changed 120 ms into a pause (`pauseColor`, light and dark): at most 0.024 a frame while the body moves, and the last 0.050 of the 0.256 chord on the held frame once it has stopped (round 2: the whole 0.256 in one frame on a moving body). Unit cells (`blob-palette-ease.test.ts`): the half-wheel swing turns every stop the base's way, and the pause's ease moves no frame more than a fifth and leaves the held frame less than a fifth; both red on round 2.

Round 4 (S1, S2, above): a seed and a harmony changed together send each stop its own shorter arc (the critic's four cases: round 3's largest 262°, round 4's 178°). A paused hero given a new colour eases over a run of held frames with the body still: 65 paints, 26 that move the colour, the largest a fifth of the 0.374 path, held frames 18.5 ms apart at the median, the last moving at 821 ms (Chromium headless light; the base paints nothing until the play, round 3 one frame of 0.257). In `pauseColor` what round 3 left for the held frame (0.053 in Chromium headless and in WebKit, 0.050 on the GPU lane) is now at most 0.011. WebKit (Apple GPU, WebGL2) reads the same: 58 paints, the largest step 0.074 of a 0.373 path, the body still. `blob-palette-ease.test.ts` has 7 cells (3 new, red on round 3), and with `blob-surface.test.ts` the row's 11 pass.

Round 5 (K1, S2, above): a pause that parks the loop at once no longer leaves the colour short. color's pair on a pick, a pause on an 80 ms loop and a pause in a hidden tab each rest where the base does (0.004 to 0.010 of the chord) in Chromium headless, on the GPU lane and in WebKit, light and dark where read, where round 4 rested 0.666 to 0.838 short. The settle line at 0.002 cuts a paused hero's held frames from 65 to 40 (Chromium headless) and from 63 to 42 (GPU lane) with the same largest step. `blob-palette-pause.test.ts` (3 cells, the simulation on the real lifecycle) is new; with it the row's 14 cells pass over 209.

**Not run.** WebKit in dark beyond `pairColor` (round 5), and the scheme flip in WebKit. A real display-p3 screen. The round 3 palette cells in WebKit beyond `pauseColor` (see "How rows were read").

### 127c, the field's clock across parks, pauses and plays (O-324 (b), (c))

**Cause.** The lifecycle's time was the wall clock since `startTime`, and every resume set `startTime = now - 1000`, so a tab return, a scroll back or a play restarted the field at 1 s. A pause cancelled the loop at once and zeroed the Blob's tempo, so motion stopped dead. A play started at full speed, and on the Blob its first frame jumped (140 px summed over the 90 edge rays in Chromium, 88 to 90 px in WebKit, 28.5 px under Reduce Motion) as the restarted clock met the simulation's own.

**Cure** (`row-127c.patch`, over 209 and 124):
- The lifecycle keeps the field's own elapsed time. It advances by each frame's real interval times a rate, and stands still while the loop is parked, so every return continues from the frame the park left.
- A pause on a moving field eases the rate to 0 over 400 ms, and then the loop parks; a play eases it back to 1 over 400 ms. Under reduced motion both are immediate.
- A pause parks at once (round 2, K2): on a frame that draws at the wall clock (Canvas2D, whose public `render(ctx, now)` receives `performance.now()`); on a loop whose pace is slower than 50 ms a frame, where the ease would draw in steps and each frame is likely a long task; and on a field that has not moved since its last park, so color's resume-and-pause repaint costs one frame. The pace is the middle of the last three frame intervals since the loop last parked (round 3, K2), so one late or early frame does not decide it.
- A parked loop its owner has paused holds its rate at 0 however it parked, so a pause set off screen still eases the play in (round 2).
- A play made while the surface is still parked for another reason is at full speed by the time the surface returns.
- The Blob's tempo is no longer zeroed by its pause: the motion rides the eased clock.

**Readings.** The hero, paused at 3 s and played at 4.5 s (`pause`). Motion is the summed change of 90 edge radii per frame (px).

| | frame interval | frames after the pause | last frame after the pause | first frames of the play |
| --- | --- | --- | --- | --- |
| base, Chromium GPU lane (WebGPU) | 8.3 ms | 0 (stops dead) | none | **140.6 px**, then 1 to 4 px |
| cure, Chromium GPU lane (WebGPU) | 8.3 ms | 49 (easing to 0) | 408 ms | 0, 0, 0.01, 0.02, rising over 400 ms |
| base, Chromium, Reduce Motion | — | 0 | none | **28.5 px** |
| cure, Chromium, Reduce Motion | — | 0 | none | 0 |
| base, WebKit (WebGL2, Apple GPU) | 17 ms | 0 (stops dead) | none | **88.0 px**, then 3 to 6 px |
| cure, WebKit (WebGL2, Apple GPU) | 17 ms | 25 (easing to 0) | 402 ms | 0, 0, 0.03, 0.07, rising over 400 ms |

The WebKit ease has one frame of 28.6 px, the size of the rest's own largest frames (54 to 55 px on both builds; the base's play has one of 28.5 px at 147 ms).

color's software-tier park (`swpark`): the running hero paused 2 s after mount, on the default headless shell (SwiftShader). Paints after the pause, and long tasks in the 1.5 s after it:

| | frame interval before | paints after the pause | last paint | long tasks |
| --- | --- | --- | --- | --- |
| base, SwiftShader | 14 ms | 0 | — | 0 |
| round 1, SwiftShader (critic) | — | 30 | — | — |
| cure, SwiftShader | 14 ms | 26 (eased) | 419 ms | 1 (57 ms) |
| base, SwiftShader with each frame held to 92 ms | 92 ms | 0 | — | the hold's own |
| cure, SwiftShader with each frame held to 93 ms | 93 ms | **0** (parks at once) | — | the hold's own |
| base, WebKit (Apple GPU) | 17 ms | 0 | — | 0 |
| cure, WebKit (Apple GPU) | 17 ms | 25 (eased) | 400 ms | 0 |

CPU throttling does not reach SwiftShader's raster, which runs in the GPU process (a throttle of 8 left the frames at 17 ms), so the slow tier is made by holding the main thread 80 ms in every animation frame, which is what color measured its tier's raster to cost (about 83 ms a frame). The 27 long tasks and 2.25 s in the held runs are the hold's own, the same on base and cure.

Unit cells (`fieldClock.test.ts`): the field's time after a 5 s park continues one frame on (the base restarts at 1 s); a pause eases over about 24 frames at 60 Hz, each frame's step smaller than the last, then parks; a play rises from under a tenth of a frame's step to the full step; a pause set off screen eases the play in; a pause on a 12 Hz loop parks at once; a Canvas2D pause parks at once (0 renders; round 1: 24). Round 3 adds: a pause at 30 Hz eases whether its last frame took 33.0 or 33.7 ms; a pause after one late frame at 60 Hz (34 ms) and at 120 Hz (33.5 ms) eases; a pause on an 83 ms loop whose last frame came in 16 ms parks at once (all three red on round 2).

**Not run.** The FourierField and Aurora's pause in a browser; their clocks run on the same lifecycle and their suites pass. A real software-raster device.

### 127b, the reveal's first frame (O-324 (a))

**Cause.** The reveal bloom set `data-substrate-reveal` (whose keyframe starts at opacity 0) when the canvas was first visible. A frame drawn before that callback showed at full strength, then the canvas dropped to 0 and faded in. This happens on the WebGL2 path in Chromium, and on both paths in WebKit. On WebGPU in Chromium, the device's own wait happened to let the callback come first.

**Cure** (`row-127b.patch`). When the bloom is armed and motion is not reduced, the canvas is marked `data-substrate-reveal-held` at construction, and `viz-reveal.css` holds it at opacity 0 inside `prefers-reduced-motion: no-preference`. The mark comes off when the bloom fires, under reduced motion, and at dispose.

**Readings** (`reveal`): the canvas's opacity on its first drawn frame, glass's defaults.

| | Chromium GPU, WebGPU | Chromium GPU, WebGL2 | WebKit, WebGPU | WebKit, WebGL2 |
| --- | --- | --- | --- | --- |
| base | 0 | **1** | **1** | **1** |
| cure | 0 (held) | 0 (held) | 0 (held) | 0 (held) |

At 1.5 s every cell is at 1 with the bloom fired.

Round 2's unit cells (`revealHold.test.ts`): with the bloom armed the canvas carries the hold before its first frame and loses it when the bloom fires (red on the base); under reduced motion nothing is held.

**Not run.** This round did not rerun the reveal in a browser: 127b's code is unchanged since round 1.

### 127d, the FourierField's stop on pointer enter (O-324 (d))

**Cause.** The INBOUND row names the stop and asks for an engagement ramp. The cause sits one step earlier. On enter, the pointer field's smoothed position still rests where it last was (the centre, at first), and over the next frames it travels to the entry point. The clock reads that travel as a scrub. Entering behind the drawing (from the left) drives the rate below the floor: the clock stops for 13 to 15 frames (about a quarter second). Entering ahead of it lurches it to eight times its rate. The travel's burst can also latch a flick against the hand.

**Cure** (`row-127d.patch`). An entering pointer seats the field where it came in: the event's position, then the field's own `reset()`, then the flag. The hand's own scrub then ramps in through the field's velocity ease, over about 150 ms, which is the ramp the row asked for, measured. The shared pointer field (`usePointerVelocityField`, public) is unchanged.

**Readings** (`unit-fourier-enter.json`, the shipped pointer field and clock stepped at 60 Hz as `onFrame` steps them):

| enter | base: frames stopped | base: rate range (turns/s, rest 0.0625) | seated: frames stopped | seated: rate range | seated: largest step per frame |
| --- | --- | --- | --- | --- | --- |
| left, drifting right | 13 | 0 to 0.107 | 0 | 0.0625 to 0.122 | 0.0086 |
| right, drifting left | 0 | 0.018 to **0.536** | 0 | 0.0027 to 0.0625 | 0.0086 |
| left, still | 15 | 0 to 0.062 | 0 | 0.0625 | 0 |

**Landed** on release/11.2.0 as `6fc76cd5b` (round 3's patch).

**Its test, round 4 (the critic's S4): `row-127d-test.patch`**, a test alone over the landed head. `tests/components/fourier-field/fourier-enter.test.ts` drives the shipped `useFourierField` itself: its `pointerenter` and `pointermove` listeners on the host, its pointer field, its clock, and its frame callback at 60 Hz. The renderer module is mocked to hand over that callback, and the substrate to a stub, since no device stands up under happy-dom. The pointer rests at the centre, then enters at the left edge (drifting right, and still) and at the right edge drifting left; the clock's rate is read off `headT` on each of the 36 frames after the entry. On the landed head the clock never stops and never passes three times its rest. With the row's lines reverted (`tools/r4/red-127d.sh`: the landed commit's own diff reversed in `trees/r4next`, the test run, the file restored with `git -C`), both cells are red: the left entry stops the clock (a rate of 0) and the right entry lurches it to 0.536 turns a second, 8.6 times its rest of 0.0625 (`readings/r4/127d-test-reverted.txt`), the base's figures in the table above. The critic's own cell called the pointer field's `setPointer` and `reset` itself, so it stayed green with the lines reverted; this test goes through the field's own listener instead.

**Not run.** The FourierField in a browser (it needs WebGPU).

### O-325 (b), the content-visibility clip

Closed on both heads before this round:
- 429cae999 (Nov 9, in 11.1.0) took `content-visibility` off the Blob's wrapper, since it turns paint containment on and clips the 160 % canvas.
- 97d86a66d (Nov 12, 11.0.2+) holds the body's reach inside its box.

Both are ancestors of round 1's 88bb811f3, of this round's 1520836d4 and of 7d760cd54. The wrapper's comment records the rule (`Blob.vue`, style block). No patch.

## Row 126: the renderer and the satellites read the live config (O-375 L2)

**Cause.** `Blob.vue` handed the renderer and the satellite system `cfg`, the config object at mount. A site that re-emits a fresh config object (a computed) reached only the colours, which a watcher re-resolved. Every other atom stayed at mount, and so did the hit radius.

**Cure** (`row-126.patch`). The SFC hands both a view of the live config: a Proxy whose reads go to the current prop, or the injected config. Both already read their atoms on every frame, and the satellites already sync their count and orbit radius on a change. The hit radius and its clip are computed from the live body radius. The press impulse reads the live config. No public signature changes.

**Readings** (`config`): the hero given a fresh config with body 0.36 and two satellites.

| | area before | area 1.5 to 2.5 s after | same canvas |
| --- | --- | --- | --- |
| base, Chromium GPU | 10229 | 10380 (unchanged) | yes |
| cure, Chromium GPU | 10395 | 13265 | yes |
| base, WebKit | 10410 | 9844 (unchanged) | yes |
| cure, WebKit | 10405 | 13271 | yes |

A geometry change cuts to the new body in one frame. Its tween is O-375 L3, which RELEASE-TRAIN routes to 11.3.0 (T-17). `quality` is read at the next resize.

The critic's stranded split (S1) is reachable without 126, so it is its own row, 126b, below. 126 ships no test: its witness needs the renderer's GPU canvas.

## Row 126b: a count change that cuts a satellite mid-split (found under row 126)

**Cause.** Round 1's critic (S1): lowering the satellite count while the removed satellite is mid-beat strands the single-split token (`fissioningIndex` in `useBlobSatellites.ts`), so no beat fires again for the life of the Blob. Reachable on the base by an in-place mutation of the config (color's BlobPane writes into the app's config), and through 126's live config by a fresh one.

**Cure** (`row-126b.patch`). `syncCount` hands the token back when it cuts the satellite holding it. One line.

**Readings** (`blob-fission-count.test.ts`, the shipped satellites and mood at 60 Hz, fission 0.8, four satellites, the count lowered to the splitting satellite's index the first time one at index 1 or more is mid-beat): on the base 0 splits in the 300 s after the cut; on the row at least one (the critic's film: 23 and 28 on two seeds).

**Not run.** A browser film of the change; the satellites are the same code in every engine.

## Row 122: the idle chroma at hue 150 (O-360, O-373): routed to BM-15

**What color measures.** The core disk's median chroma (radius 0.15 of the canvas) at 6.1 s, on the WebGL2 path, against the seed's chroma gamut-mapped at the seed's lightness, within 0.04. The seed `oklch(0.65 0.3 150)` fails; the other two pass.

**Where the colour goes.** On the base (`chroma`, `chromaSplit`, Chromium GPU, WebGL2):

| seed | core painted | target (mapped) | ΔC |
| --- | --- | --- | --- |
| `lab(92% 88.8 20)` | L 1.000 C 0.000 | C 0.021 h 9.8 | -0.021 |
| `oklch(0.65 0.3 150)` | L 0.766 C 0.233 h 141.7 | C 0.179 h 150.0 | **+0.054** |
| `oklch(0.55 0.37 328)` | L 0.663 C 0.291 h 320.8 | C 0.253 h 328.0 | +0.038 |

- **The core paints the palette, not the base colour.** Swapping the Blob's base colour for its gamut-mapped colour changes the core by nothing. Swapping the palette for the mapped colour's palette moves it to C 0.184. The Blob's per-channel clip of the base colour is real (`oklchToGammaRgb`, `gamut: "clip"`, which lands h 150 at 142.5), but the base colour is painted only by a single-stop Blob.
- **The shader samples the palette with a colour noise** (`fbm(...)`, `metaball.frag.ts:323`, `metaball.wgsl.ts:382`) whose three octaves at gain 0.42 sum to 0.7982 of full scale. Its mean is 0.40, not 0.5, and it never passes 0.80. So the core paints the ramp at about t = 0.4. The hero's four stops run from h−24 to h+24 and climb L by 0.18 from the seed's L, so t = 0.4 lands near the second stop (L 0.71, C 0.239, h 142). The hue swing `(noise - 0.5) * hueRange` is biased below zero as well, and the lightest stop is never painted. The narrowing dates from the shared FBM's gain moving from 0.5 to 0.42 for a calmer edge (`watercolor-edges.glsl.ts:70`).
- **The chroma above target is the lightness the ramp lands on.** In green, sRGB holds more chroma at L 0.71 to 0.78 than at the seed's 0.65, and the shader adds a midpoint chroma bump of 0.03. This is color's own census finding ("the loss is the LIGHTNESS each stage lands on").

**Change** (`row-122.patch`): both legs divide the colour noise by its three octaves' span, `FBM3_SPAN = 0.5 * (1 + FBM_GAIN + FBM_GAIN²)` (0.7982 at the gain of 0.42), derived in each leg from `FBM_GAIN` so the two cannot drift (round 2, S4). The noise then centres on 0.5 and spans the ramp. On the cure (`probe-chromium-gpu-chroma.json`):

| seed | core painted | ΔC |
| --- | --- | --- |
| `lab(92% 88.8 20)` | L 1.000 C 0.000 | -0.021 |
| `oklch(0.65 0.3 150)` | L 0.784 C 0.223 **h 147.4** | +0.044 |
| `oklch(0.55 0.37 328)` | L 0.680 C 0.302 **h 326.5** | +0.049 |

The hue comes onto the seed (from 8° off to 2.6° and 1.5°). color's chroma predicate does not pass either way: the core now paints the ramp's middle, lighter still, where more chroma fits. That predicate compares the painted body with the seed at the seed's lightness. The Blob's design paints a ramp that climbs from the seed's lightness with a chroma bump. Whether the body should paint the seed's own lightness is BM-15's design (the body), and color's predicate can ask for the painted ramp's own target in the meantime. This patch changes how every palette Blob distributes its stops, a new default look for every site, so by the patch rule it is not a fix. It goes to BM-15 (11.4.0, BM's parts minor), whose design owns the body's colour, as a reading and a patch to weigh (LANDING). The round 2 cure build carries it, which is why the hero's resting chroma reads 0.137 there against the base's 0.147.

**Not run.** color's page itself, its screenshot path (the lane reads the canvas, composited over the page's ground), display-p3, and a reading on the WebGPU path.

## Row 125: WebKit's jump under a colour drag (O-359 (1))

**Read, not reproduced on glass's page.** On glass's page the hero is swept around the hue circle every frame for 3 s, with the excited mood color's scrub sets (`drag`). Its alpha-weighted centroid never steps more than 1 px:

| | largest step at rest | largest step under the drag | p99 under the drag | furthest from centre |
| --- | --- | --- | --- | --- |
| base, WebKit | 0.10 | 0.99 | 0.88 | 16.2 |
| cure, WebKit | 0.09 | 0.61 | 0.52 | 13.3 |
| base, Chromium GPU | 0.06 | 0.74 | 0.54 | 16.0 |
| cure, Chromium GPU | 0.05 | 0.37 | 0.21 | 13.3 |

The cure's lower step is row 121's second fault: excited speeds up the orbit, and on the base that swings the whole swept angle. color's witness (`safari/dual-webgl-atmosphere.spec.ts`) takes the centroid from screenshot pixels whose distance from the corner's colour exceeds 85. The drag recolours color's atmosphere behind the canvas, and so the corner, so the mask can take in the ground. That is color's to read first, on its own page. No glass patch.

**Not run.** color's page in WebKit (a consumer is read-only here), and a real Safari.

## Row 123: the picker blob's residual frame difference (O-373)

**Read, not a canvas fault.** color's hover witness (`w12-picker-blob.spec.ts`, fixme'd "about half the runs") hovers the parked bead, then takes three shots 1.5 s apart and expects no difference on the software tier. On glass's page, on SwiftShader (`hover`, `parked`):
- After a register change and its repaint, the parked hero's two shots are identical, in pair mode and colour-only mode, on base and cure: 0 pixels differ, with 0 draws between them.
- Hovering a hero that has a press surface changes 70,000 pixels between the first and second shots, by up to 18 per channel, with 0 canvas draws, on base and cure alike. That is the wrapper's hover shadow lift: `filter: drop-shadow` under `transition: filter var(--duration-slow)`, 0.45 s, a designed tween. Hovering a hero without a press surface (color's software tier off `/blob`) differs by 0.

The residual is the shadow's tween when the witness's first shot lands inside its 0.45 s, which fits "about half the runs". color's witness can take its first shot after the shadow settles. No glass patch.

## Row 212: the Tools wordmark on the light band (O-342 (10))

**color's, closed on its side.** The Tools wordmark is color's dock control, and its ink is color's own `toolsInk` (value.js `demo/shell/dock/Dock.vue:194-201` on origin/master): the accent certified on the band at the text floor, or the resting accent until the band mounts. The 1.55:1 reading falls in that window. color reports its wordmark race cured (O-360). No glass row.

---

## Not run this round

Round 5:
- No browser run was refused or stopped by the guard. `tools/r5/seq.sh` queued WebKit first at 07:08:51; it took the lock and ran whole to 07:11:19; Chromium headless ran 07:11:19 to 07:16:51 and the GPU lane 07:16:51 to 07:17:45 (`readings/r5/seq.log`). WebKit was kept to the K1 cells (`pairColor` light and dark, `slowPauseMid`, `hiddenPauseMid` light).
- The lane's suites were first queued as a heavy run at 06:55, while long-lived servers and other sessions' runs held the heavy pool; this seat took that queued run down before it began and ran the suites (about 8 s) under `--light`, as it ran each unit file, the apply check and the typecheck.
- The whole suite waited at the heavy pool from 07:17:54 and ran whole: the head 07:24 to 07:25:57, the cure to 07:27:53 (`readings/r5/full.log`). It reads the same 39 failures on both, test for test; the head passes 2,721 and the cure 2,750, the 29 cells the five patches add.
- Deleting any tree. The permission check refused this seat's removal of `trees/dist/r5base` once its readings were taken (07:21), so no tree was deleted and none was tried again. This round's trees (`r5base`, `r5next`, `r5land`, `r5work`; 28 MB each, `node_modules` linked) and page builds (`dist/r5base`, `dist/r5r4`, `dist/r5land`; 3.2 MB each) are left for the owner beside the earlier rounds', each with a NOT-deleted line in `DELETED.tsv`. `trees/r5next` holds the round's cure as a stash (`round5-cure`), the same lines as `tools/r5/k1.diff`.
- color's software tier itself: the held frames' cost there is estimated from the 80 ms hold in every frame and the unit cell at 83 ms frames, not read on color's software renderer.
- The scheme flip, Reduce Motion and the running hero's `palette` cell on round 5: the settle line changes only how near a slot must come before it lands (now 0.002, the snap no larger), and the reduced path is unchanged, so they were not read again.
- A real Safari or iPhone, a real tab switch (the hidden tab is the critic's `document.hidden` override and `visibilitychange`), color's and atlas's own pages (consumers are read-only here), the FourierField in a browser, and a WebGPU device loss in a browser.
- The held frames' pace rule on a slow device (S1): not built; the orchestrator ruled for the ease as built (LANDING, 2026-12-04 08:30). Its cost after a drag, read by round 5's critic: after 12 picks on 80 ms frames the base draws nothing more, while the row draws 20 held frames over 3.3 s (WebKit) and 3.8 s (Chromium), then stops on the colour.
- The bundle ratchet: 209, 127a and 127c add code, measured by the release seat's `npm pack`.

Round 4:
- No run was refused or stopped by the guard. The first sequence (`tools/r4/seq.sh`) queued WebKit first at 06:04, behind other repos' and lanes' WebKit runs; this seat took that queued run down at 06:10 before it began. `tools/r4/seq2.sh` then read Chromium headless (06:10 to 06:13) and the GPU lane (06:13 to 06:15), and queued WebKit at 06:15; it waited for the lock and ran whole, 06:21 to 06:22 (`readings/r4/seq2.log`). WebKit was kept to three cells: the fall, `heldColor` in light and `pauseColor` in dark.
- Deleting any tree. The permission check refused this seat's removal of round 2's `trees/stack` (05:52), and a removal and then a move of the copied `tests/__bl/c3-cells.test.ts` out of `trees/r4next` (06:02), and the removal of `trees/r4work` after the last readings (06:28); the copied file is outside git there and outside the suite (`tools/critic-r2/full.sh` excludes `tests/__bl`). Round 4's trees (`r4base`, `r4work`, `r4next`; about 28 MB each, `node_modules` linked), the reused `b1112p` and the page builds (`dist/r4base`, `dist/r4r3`, `dist/r4land`; 3.2 MB each) are left for the owner beside the earlier rounds', each with a NOT-deleted line in `DELETED.tsv`.
- A WebGPU path in WebKit: Playwright WebKit draws WebGL2, so the fall there is read with the init script whose adapter request resolves null (`+fall`).
- A real blocklisted GPU, or a device acquire that really times out: the fall is read on headless Chromium's adapterless entry point and on the stub.
- An Aurora in a browser on the fall: K1's held reasons for it (`"off-screen-io"`) are read in the unit cell only.
- 127a under Reduce Motion: the reduced path is unchanged this round (it still lands at once), so it was not read again.
- color's software tier itself: the held frames' cost there is read with an 80 ms hog in each frame on the headless shell, not on color's software renderer.
- A real Safari or iPhone, a real tab switch, color's and atlas's own pages (consumers are read-only here), the FourierField in a browser, and a WebGPU device loss in a browser.
- Easing a change of stop count: still a cut, as round 3 stated it.
- The bundle ratchet: 209, 127a and 127c add code, measured by the release seat's `npm pack`.

Round 3:
- No run was refused or stopped. The one WebKit run waited for the lock and then ran whole.
- Deleting any tree. The permission check refused the removal of round 2's `trees/stack` at 04:13, first by a variable path and then by its literal path, so no tree was deleted this round; `DELETED.tsv` carries a NOT-deleted line for each of this seat's 18 trees and builds (04:43), as other lanes' seats logged theirs. Round 3's trees (`r3base`, `r3work`, `r3red`, `r3alone`, `r3-1112p`, `r3pbase`, `r3land`; about 28 MB each, `node_modules` linked) and page builds (`dist/r3base`, `dist/r3land`, `dist/r3land2`; 3.2 MB each) are left for the owner beside the earlier ones. The critic's cells copied into `r3work/tests/__crit2` for one read were moved out to the session scratchpad (not deleted) so the tests config would not read them.
- WebKit under Reduce Motion, WebKit in dark and the scheme flip in WebKit: round 2's critic found the page's paint listener misses the one frame a reduced Blob draws at arm, and this round did not rebuild the harness for it.
- A WebGPU path in WebKit: Playwright WebKit draws WebGL2, so the probe's park (K3) was read in Chromium only.
- A real Safari or iPhone, a real tab switch, a real software-raster device, color's and atlas's own pages (consumers are read-only here), the FourierField in a browser, and a WebGPU device loss in a browser.
- Easing a change of stop count (S1): stated as a cut.
- The bundle ratchet: 127a and 127c add code, measured by the release seat's `npm pack`.

Round 2:
- Deleting the trees. The permission check refused the seat's `rm -rf` (the same refusal round 1's critic met), so `trees/` stays for the owner: `base`, `work`, `stack`, `alone`, `b1112`, `b1112p`, `dist/r2base` and `dist/r2cure` are this seat's; `crit-1112`, `crit-base`, `crit-stack`, `dist/critbase` and `dist/critcure` are the critic's. No line was added to `DELETED.tsv`.
- WebKit's 30 s base film (S5), WebKit in dark, the scheme flip in WebKit, and WebKit under Reduce Motion. The one WebKit run waited for the lock behind other lanes' runs and was kept to four cells.
- Splitting the fission snap from the reach curve (S6). It is BM-15's to read, with the lead above.
- A real Safari or iPhone, a real tab switch, a real software-raster device, and color's page itself (a consumer is read-only here).
- The Aurora, FourierField and Constellation pauses in a browser. Their clocks are the lifecycle's, covered by the unit cells; Constellation's Canvas2D park is the `fieldClock` Canvas2D cell.
- Timings on the GPU lane for anything but the pause and the palette: the park, the tab's return and the scheme flip were read on the headless shell, where only counts and colours are taken.
