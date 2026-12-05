# 11.2.0-rc.4: the release record

The release seat, 2026-12-04, from 10:24 (times are this Mac's, EST). Model: claude-opus-5-5.

Tree: the release worktree `/Users/mkbabb/Programming/.glass-release-1120`, branch `release/11.2.0`, at `a3a53575b` when the seat began (pushed, 54 commits past `v11.2.0-rc.3` plus the merge of release/11.1.2, which brings 11.1.4). Logs, scripts and readings: `~/.dev-logs/glass-1120/rel4/`.

## Step 1. CHANGELOG and version: `0c8e590a6`

- `## 11.2.0-rc.4 — 2026-12-04` added above rc.3's section. It opens with "The fourth candidate for 11.2.0: rc.3 with the additions below. Nothing is removed or renamed." and has 33 bullets, built from the 54 commits' bodies and the lanes' changelog lines (ports SITES and LANDING, the slider lane's LANDING, phone-register's LANDING, surfaces' SITES, dock-rail's LANDING). Related commits are grouped; the test-only commit (`908a3d985`) has no bullet.
- New public names: `useRootScrollLock` (`/dom` and the root barrel), `--spring-<name>-arrival-duration`, `--type-caption-floor`. `--slider-touch-target` is 2.75rem (was 1.5rem).
- Changed defaults: the Dialog's 24 px corner; the flush sheet's square edge corners and home-bar pad; the 44 px slider on touch; the scroll ring's glide; the sheet's slide on the bloom spring; the 14 px captions on touch; `--ease-cartoon-punch` on the panel spring; the selected toggle-group item at 20 % with a 55 % rim; the selected Chip's pop removed.
- 11.1.4's two fixes (the folded dock's persistent-end hold, and the overlay leave fix) are each a bullet, marked "from 11.1.4": rc.3's section did not carry them.
- Lint: `rg -P -i -f docs/tranches/BL/driver/register-lint.pattern` on the section: no hit. A grep for internal ids (`O-`, `G-H`, `GM-`, `M-<n>`, `row <n>`, lane, tranche, `B<n>`): no hit. `tests/docs/consumer-prose.test.ts` passed in the unit suite.
- `package.json` and `package-lock.json`'s two root `version` fields set to `11.2.0-rc.4`.
- Commit: `chore(release): 11.2.0-rc.4 — version and CHANGELOG entry`.

## Step 2. Bundle ratchet: `b172fbfed`

- `npm run build` on the clean committed tree at `0c8e590a6` (guarded, rc 0), then `npm pack --ignore-scripts --json --pack-destination ~/.dev-logs/glass-1120/rel4/pack-r1` (guarded light). Unpacked content (`tar -xOzf | wc -c`): **3,177,153 B**, equal to npm's `unpackedSize`; 921 entries; tarball 1,156,545 B.
- `.bundle-ratchet` 3131947 -> 3177153 (+45,206 B). `npm run verify:package` on that: CLEAN, ratchet equal, published-name roster 292 = 292.
- Commit: `chore(build): bundle-ratchet rebind 3131947 -> 3177153 (+45206 B: rc.4's useRootScrollLock, the slider's touch target and touch intent, the sheet and Dialog fixes, the canvases' pause, park and reveal, the Blob's hue ease, the arrival clocks, the scroll ring's glide, the overlay's resting anchor, the ports' fixes, and 11.1.4's dock hold and leave fix, merged; measured by npm pack after the committed-tree build at 0c8e590a6)`.
- Both commits pushed (`a3a53575b..b172fbfed`). **ci.yml run 47365761396 on `b172fbfed`: success.**

## Step 3. release.sh's steps, one at a time

### 3a. Before the browsers (`chain-a.sh`, head `b172fbfed`, tree clean)

Each through `~/.claude/guard/guarded` (heavy). The first waited about seven minutes in the guard's queue for a heavy slot (all five held by other sessions); none was refused.

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- npm run demo:dist:build` | rc 0 (10:32 to 10:39, queue wait included) |
| prepublishOnly, 1 | `guarded --timeout 20 -- npm run typecheck` | rc 0, no error |
| prepublishOnly, 2 | `guarded --timeout 20 -- npm run build` | rc 0 |
| prepublishOnly, 3 | `guarded --timeout 45 -- npx vitest run --maxWorkers=2` | rc 0: 338 files, 2,905 passed, 5 expected fail |
| verify:package | `guarded --timeout 15 -- npm run verify:package` | rc 0, CLEAN; ratchet 3,177,153 equal; roster 292 = 292 |
| test:browser | `guarded --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 2 files, 6 passed |

prepublishOnly was run as its three commands, not `npm run prepublishOnly`, so the unit suite could take `--maxWorkers=2` (machine law; `vitest.config.ts` sets no bound).

### 3b. The pixel floors, on the GPU lane (`chain-b.sh`)

The floors need a real GPU: the spec reads the aurora and the Blob back from the live WebGL2 path, and on SwiftShader the Blob's ceiling reads 0.997 where Metal reads about 0.29 (the spec's own note, `substrate-paints-color.spec.ts:664`). So they ran on **Chrome for Testing** (Playwright `chromium-1228`, 149.0.7827.55, channel `chromium`, new headless), with the project's own flags `--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu --ignore-gpu-blocklist`. That was read off the live process during the planted run. The lane is an untracked wrapper, `tests-visual/.rel-pf.config.ts`: the base config with the `chromium-headless-new` project's `channel` set to `chromium`, and its dev server through `.rel-vite.config.ts` on a private cache.

| floor | command | result |
| --- | --- | --- |
| green | `guarded --timeout 20 -- env PI_REPORT=.cache/pi-report-green.json npx playwright test -c .rel-pf.config.ts substrate-paints-color.spec.ts --project=chromium-headless-new --workers=1`, then `node pi-gate-verify.mjs --expect=green` | 3 passed; GREEN. Aurora mean channel 102.0 to 240.3 over the default and ten presets (floor 8); Blob coverage 0.177 and 0.178 (floor 0.1, ceiling 0.7) |
| planted | the same with `PI_PLANT=all`, then `--expect=planted-red --floors=aurora,blob --plant=all` | aurora 0.0 on every preset and Blob 0.000, both RED on their own assertion; the verifier: "2 floors RED-ed on the planted defect; the floors bite" |
| flood | `PI_PLANT=blob-flood ... -g 'blob keeps'`, then `--expect=planted-red --floors=blob-ceiling --plant=blob-flood` | Blob 1.000 of the paintable interior, past the 0.7 ceiling, RED; the verifier: "1 floors RED-ed ... the floors bite" |

Reports: `~/.dev-logs/glass-1120/rel4/pf-pi-report-{green,planted,flood}.json`.

A separate read on the same binary and flags (`pf-renderer.mjs`, guarded): Chrome for Testing 149.0.7827.55, `UNMASKED_RENDERER_WEBGL` = "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)". The spec masks that extension in its own page, by design, so the renderer is read beside it rather than inside it.

### 3c. gate:exits, all 16 parts (`chain-b.sh`)

`release-11-1-1/gate.sh`'s four parts and four projects, one Playwright process each, run past any failure. Each ran through an untracked wrapper, `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts`: the templates in `driver/private-vite-cache/`, a private cacheDir (`rel4/vite-cache-rc4`) and `optimizeDeps.entries: ["index.html"]`. `GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium parts: `guarded --timeout 60`. WebKit parts: `guarded --exclusive webkit --timeout 60`. Several WebKit parts waited on the webkit lock behind other sessions' runs, a wait, not a refusal. One JSON report per part: `rel4/x-<project>-<n>.json`; logs `rel4/b-x-<project>-<n>.log`.

| project | part 1 | part 2 | part 3 | part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 38 passed, 3 skipped | 33 passed, 11 skipped | 41 passed, 3 skipped | 17 passed, 1 skipped |
| chromium-desktop | 29 passed, 12 skipped | 43 passed, 1 skipped | 44 passed | **17 passed, 1 failed** |
| webkit-phone | 25 passed, 16 skipped | 33 passed, 11 skipped | 27 passed, 17 skipped | 16 passed, 2 skipped |
| webkit-desktop | 29 passed, 12 skipped | 43 passed, 1 skipped | 44 passed | **17 passed, 1 failed** |

Times 10:43 to 11:45, load 6.7 to 14. No flaky cell. The skips are the spec's own (phone forms, outside presses Playwright WebKit's tap cannot make, and the like).

**The one failing cell, in both desktop engines: "still · a Slider holds still under reduced motion"** (`release-11-1-1-reduce.spec.ts:481`). The cell films the fill's computed `transform` through a held mouse press under reduced motion and expects three runs: rest, pressed, rest. On rc.4 the fill holds `none` on every frame (Chromium 134 frames, WebKit 72), so there is one run, and `expect(runs.length).toBe(3)` fails. The clocks half of the cell (every part on a zero clock) passes. The phone forms read only the clocks and pass.

### 3d. A-B-A, against an archive of v11.2.0-rc.3

`git archive v11.2.0-rc.3` without `docs/tranches/` into `rel4/rc3-tree`, its own git root, node_modules linked to the main checkout, with the same two wrappers and its own private cache (`rel4/vite-cache-rc3`). `aba.sh` runs one cell rc.4, rc.3, rc.4, each guarded (WebKit under `--exclusive webkit`). Logs and reports `rel4/aba-<label>-<leg>.{log,json}`, summary `rel4/aba-summary.txt`.

| cell | project | rc.4 (A1) | rc.3 (B) | rc.4 (A2) |
| --- | --- | --- | --- | --- |
| still · a Slider holds still under reduced motion | chromium-desktop | fail, 1 run: `none` × 146 | **pass**, `none` × 2, `matrix(1, 0, 0, 0.97, 0, 0)` × 62, `none` × 79 | fail, `none` × 143 |
| the same | webkit-desktop | fail, `none` × 75 | **pass**, `none` × 2, `matrix(1, 0, 0, 0.97, 0, 0)` × 32, `none` × 38 | fail, `none` × 74 |
| routes · a CommandDialog keeps its list through its exit by pick | chromium-phone | pass | fail: `scrollIntoViewIfNeeded: Cannot find context with specified id` (the page reloaded under the cell) | pass |

- **The Slider cell is red on rc.4 and green on rc.3 on every leg, in both engines, at load 7 to 10. By this seat's rule it is a regression, so nothing was tagged.** Its cause is in the tree: `1520836d4` ("fix(slider): a held fill keeps its shape, its end at the thumb") deletes the held fill's scale: the 1.02 × 0.94 squash under motion, and the reduced-motion arm's `transform: scale(1, 0.97)` on `.glass-slider:active .slider-range, .glass-slider[data-held] .slider-range` (rc.3's `slider/styles.css:330-335`), which is the step this cell films. The fill is now never scaled, by design ("The held fill is never scaled, so it no longer stretches, squashes or swings past the thumb"). The slider lane's own LANDING notes that `DESIGN.md:109`, "Sliders squish", no longer holds since that row landed; no lane record names this exits cell. So the product does what its commit says, and the exits spec still asks for the press to reach the fill as a transform. Which way it is settled (the spec reads the press some other way, such as the fill's ink, or the squish comes back under reduced motion) is the orchestrator's call. This seat changed no code.
- **The CommandDialog cell is green on rc.4 (2 of 2) and red on rc.3**, with the reload signature of the shared-dependency-scan fault. rc.4 carries that fault's fix (`88bb811f3`, the dep scan starts from `index.html`, and the Alert and Skeleton samples import from the package root). In the full chain it passed in every route on all four projects (by outside is skipped on webkit-phone). Not a regression.

### 3e. The routed demo boots and paints

`demo-probe.mjs`, guarded (a browser run, 10 min): `vite preview` of the `dist-demo/` built in 3a, headless shell with ANGLE Metal, one browser, a new context per route, everything closed in `finally`. Seven routes at 1440 × 900: `/`, `/substrates`, `/substrates/aurora`, `/substrates/blob`, `/substrates/fourier-field`, `/containers/command`, `/dock`. Every route 200, **no console error and no page error**, and every canvas on each route draws: 11 canvases in all, luminance spread 7.3 to 25.2 and 10 to 125 colour bins each (a blank canvas reads near 0 and 1). Renderer "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)". Reading: `rel4/demo-probe.json`. No preview server was left running.

## Step 4. Tag: not done

Stopped before tagging, as the rule says, for the Slider cell above. No `v11.2.0-rc.4` tag exists locally or on origin. The two wrapper files were removed. `release/11.2.0` stands at `b172fbfed`, pushed, clean, CI green (47365761396).

To resume once the cell is settled: land the settlement on the branch (with its own ratchet rebind if it changes the package), take CI to green on the new head, re-run the two desktop part-4 exits cells and the A-B-A (the other 14 parts hold unless the settlement touches what they read), then tag by hand on that head, `git tag -a v11.2.0-rc.4 -m "glass-ui v11.2.0-rc.4"`, and push the tag. The CHANGELOG section needs no change unless the settlement changes a behaviour it names.

## Step 5. Release run: not run

No release run, no publish, no dist-tag change; `next` stays 11.2.0-rc.3 and `latest` 11.1.4. No deploy-demo run. For reference only, the local pack of the committed tree at `0c8e590a6` (step 2) read integrity `sha512-OuZlch1gUil8/frb2OQze46QtX/E8HET1gnCdMbyzj7Yydn3qam0FjXnycAOoZX6aNaDoPfck+vV9moWao+HWw==`, shasum `318cee112c386f79ef05501a1689677043a0b75a`. The registry's tarball will differ, since release.yml packs its own build.

## What was not run

- The tag, release.yml, the registry and tarball reads, deploy-demo.yml: stopped before step 4.
- `scripts/release.sh` itself: its regex rejects a prerelease, so its steps were run one at a time, as for rc.1 to rc.3.
- `npm run prepublishOnly` as one command: run as its three commands, for the worker bound.
- Real Safari, an iPhone or iPad, Firefox: none here. WebKit is Playwright's build 2287 (the exits config's).
- The release-sh comment's human pre-tag paint review items other than the routed demo's boot and paint (the Safari var()-blur and device rows): not in this seat's brief.

## Cleanup

- Removed from the worktree before stopping: `.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-pf.config.ts`. The tree is clean at `b172fbfed`.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` (11:53): `rel4/rc3-tree` (606 MB), `rel4/vite-cache-rc4` and `rel4/vite-cache-rc3` (11 MB each).
- Kept in `~/.dev-logs/glass-1120/rel4/`: every log, the JSON reports, the pack of `0c8e590a6` (`pack-r1/`), and the scripts (`chain-a.sh`, `chain-b.sh` with the pixel-floor wrapper inline, `aba.sh`, `demo-probe.mjs`, `pf-renderer.mjs`).

## Resume (2026-12-04 evening)

The resume seat, 2026-12-04, from 21:30 (times are this Mac's, EST, from `date`). Model: claude-opus-5-5. Tree: the release worktree, `release/11.2.0` at `b172fbfed` when the seat began (clean, equal to origin, no `v11.2.0-rc.4` tag). Logs, scripts and readings: `~/.dev-logs/glass-1120/rel4r/`.

The settlement is the slider press row (`docs/tranches/BL/design/slider-press/`, round 3, critic clean): a held slider shows its press in a plate of the page's ink on its fill and thumb, never in its shape, and the hold takes a primary press only and ends when a context menu opens unless the page cancels it. The exits `still` cell reads the press in the fill's plate.

### R1. The row: `a1f55e7a0`

- `cure.patch` sha256 `48276b44ce0c7278e2b5ebcfd703e5fb9b56eab7af9e653f73972193a2572de0` (374 lines), equal to LANDING. `git -C <worktree> apply --index --check -v`, then `apply --index`, on `b172fbfed`: all five files clean (`CHANGELOG.md`, `useDockHold.ts`, `slider/styles.css`, the reduce spec, `press-ink.test.ts` new), 237 lines added and 21 removed.
- The CHANGELOG sentence: the round-3 critic's shorter form (critique.md, round 3, note 3) in place of the patch's 56-word one, and the bullet rewrapped at 90 columns, which also takes "A press on" off its short line. 52 words: "While a slider is held, by the main mouse button or by a finger once it slides, its fill and a thumb coloured with `--slider-thumb-bg` take a light wash of the text colour, easing in and out, or at once under reduced motion; the thumb's own background stays as you set it." `rg -P -i -f docs/tranches/BL/driver/register-lint.pattern` on the sentence, the bullet and the whole rc.4 section: no hit. The id scan (`O-`, `G-H`, `GM-`, `M-<n>`, `row <n>`, lane, tranche, `B<n>`): no hit.
- Commit: "fix(slider): a held slider shows its press in a plate of the page's ink, and a right press or a cancelled menu leaves no hold", with a consumer-prose body and no internal ids (the lane-reference line left out; the body passes the same lint and id scan).

### R2. The ratchet: `7985347cf`, CI green

- `ratchet.sh`: `guarded --timeout 20 -- npm run build` on the clean committed tree at `a1f55e7a0` (queued 21:32 to about 21:44 for a heavy slot, all five held; not refused; rc 0 at 21:45:14), then `guarded --light --timeout 10 -- npm pack --ignore-scripts --json --pack-destination rel4r/pack-r2` (rc 0). Unpacked content (`tar -xOzf | wc -c`): **3,178,230 B**, equal to npm's `unpackedSize`; 921 entries (the new unit test is not packed); tarball 1,156,659 B.
- `.bundle-ratchet` 3177153 -> 3178230 (+1,077 B). Commit: `chore(build): bundle-ratchet rebind 3177153 -> 3178230 (+1077 B: the held slider's press plate on its fill and thumb, and the hold's primary-press gate and context-menu end; measured by npm pack after the committed-tree build at a1f55e7a0)`.
- Both commits pushed at 21:45 (`b172fbfed..7985347cf`). **ci.yml run 47469433351 on `7985347cf`: success** (02:45:50Z to 02:47:52Z; typecheck, demo:dist:build, build, npm test).

### R3. What the row reaches, re-run on `7985347cf` (`chain-r.sh`, then `chain-aba.sh`)

Each through `~/.claude/guard/guarded`; the exits and slider-spec runs through untracked wrappers (`.rel-vite.config.ts` and `tests-visual/.rel-exits.config.ts` from `driver/private-vite-cache/`, plus `tests-visual/.rel-sl.config.ts`, the base Playwright config over the same private-cache server), cache `rel4r/vite-cache-rc4`, `GLASS_UI_DEMO_OWN=1` on a free port per run. Reports `rel4r/x-<project>-4.json`, logs `rel4r/c-*.log`, summary `rel4r/c-summary.txt`.

| step | command | result |
| --- | --- | --- |
| unit suite | `guarded --timeout 45 -- npx vitest run --maxWorkers=2` | rc 1: 339 files, 2,912 passed, 5 expected fail, **1 failed**: `tests/gates/boot-graph.test.ts`, "the dist-demo it measures is NEWER than every source": `dist-demo/` was the first seat's 10:39 build, older than the row's sources. Not a code failure; see the boot-graph row below |
| test:browser | `guarded --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 2 files, 6 passed (`liquid-fill.tint-tween`, `slider.size-tokens`) |
| verify:package | `guarded --timeout 15 -- npm run verify:package` | rc 0, CLEAN; ratchet 3,178,230 equal; roster 292 = 292 |
| exits part 4, chromium-phone | `guarded --timeout 60 -- … playwright test -c .rel-exits.config.ts --project=chromium-phone --workers=1 -g "(site\|fade\|fold\|mark\|press\|still) · "` | 17 passed, 1 skipped (as on `b172fbfed`); `still` passes: root, track, fill, plate and thumb on `0s` |
| exits part 4, chromium-desktop | the same, `--project=chromium-desktop` | **18 passed** (was 17 and 1 failed); `still`: transform `none` on every frame, plate rest × 2, `oklab(0.216128 … / 0.12)` × 60, rest × 73 |
| exits part 4, webkit-phone | `guarded --exclusive webkit --timeout 60 -- …` `--project=webkit-phone` | 16 passed, 2 skipped (as before); `still`: the five clocks on `0s` |
| exits part 4, webkit-desktop | the same, `--project=webkit-desktop` | **18 passed** (was 17 and 1 failed); `still`: transform `none`, plate rest × 1, `oklab(0.216129 … / 0.12)` × 31, rest × 37. Waited 22:05 to 22:16 on the webkit lock behind other sessions' runs |
| slider specs | `guarded --timeout 20 -- … playwright test -c .rel-sl.config.ts slider-forced-colors.spec.ts a11y-slider.spec.ts --project=chromium-headless-new --workers=1` | rc 1: 4 passed (the three forced-colours arms, the configurator's LabeledSlider), **1 failed**: `a11y-slider · aurora — no nameless thumb`, 13 of 19 thumbs nameless. A-B-A below: red on rc.3 too |
| demo build, then the boot-graph gate | `guarded --timeout 20 -- npm run demo:dist:build`, then `guarded --light --timeout 10 -- npx vitest run --maxWorkers=2 tests/gates/boot-graph.test.ts` | rc 0 (23:00 to 23:02), then rc 0: 1 file, 14 passed. With the unit suite's other 2,912 passes on the same head and ci.yml's whole suite green after its own demo build, the suite stands |

Only the reduce spec mounts a Slider in the exits gate (`release-11-1-1/reduce-harness.ts:69`), all five of its cells are in part 4, and between `v11.2.0-rc.3` and this head the reduce spec is the only exits file that changed. `useDockHold`'s one caller in code is `Slider.vue`. So parts 1 to 3 hold from the first seat's chain. The three tests-visual specs about the slider itself were the other witnesses; `slider-spectrum-fallback.spec.ts` was left out (What was not run).

### R3b. A-B-A against an archive of v11.2.0-rc.3 (`aba.sh`, `aba-sl.sh`)

`git archive v11.2.0-rc.3` without `docs/tranches/` into `rel4r/rc3-tree` (647 MB), its own git root, `node_modules` linked to the main checkout, with the same wrappers and its own private cache (`rel4r/vite-cache-rc3`). Two branches there: `rc3-own`, the archive as it is, and `rc4-cell`, rc.4's reduce spec (from `a1f55e7a0`) over rc.3's source, so the B leg runs the changed cell. Each leg guarded, WebKit under `--exclusive webkit`. Logs and reports `rel4r/aba-<label>-<leg>.{log,json}`, summary `rel4r/aba-summary.txt`. Times 22:21 to 23:00, load 13 to 37.

| cell | project | rc.4 (A1) | rc.3 (B) | rc.4 (A2) |
| --- | --- | --- | --- | --- |
| still · a Slider holds still under reduced motion | chromium-desktop | pass: transform `none`; plate rest × 2, held × 62, rest × 74 | fail, expected: transforms `none` and `matrix(1, 0, 0, 0.97, 0, 0)` (rc.3's squash), plate `rgba(0, 0, 0, 0)` × 134 (no `::before` drawn) | pass |
| the same | webkit-desktop | pass: transform `none`; plate rest × 1, held × 31, rest × 36 | fail, expected: the squash, plate one value × 70 | pass |
| the same | chromium-phone | pass (five clocks `0s`) | pass (rc.3's undrawn plate reads its initial `0s`) | pass |
| the same | webkit-phone | pass | pass | pass |
| a11y-slider · aurora — no nameless thumb | chromium-headless-new (B on `rc3-own`) | fail, 13 of 19 nameless | **fail, 13 of 19 nameless** | fail, 13 of 19 |

- The still cell: green on rc.4 on every leg in all four projects. rc.3 reads red on the new cell at the desktop forms because it squashes the fill and draws no plate, which the 11:57 ruling expects; not a regression. rc.3's own transform cell passed in both desktop engines in the first seat's A-B-A (11:46, 11:51), unchanged since.
- The a11y cell: red on rc.3 as on rc.4, so not a regression of this release. The nameless thumbs are the aurora demo's Motion panel (Pull, Drift, Hue drift, Breath, Breath time) and Finish panel (Saturation, Mottle, Stroke size, Impasto, Wet edge, Granulation, Weave, Paper grain): each has a text label beside it that never reaches its thumb. Demo markup, outside the package and outside this row. The page snapshot is kept as `rel4r/a11y-aurora-error-context-c.md`. Not fixed here (no code changes in this seat).
- No cell is red on rc.4 and green on rc.3.

### R4. Tag: `v11.2.0-rc.4`

At 23:03, with the wrappers removed (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-sl.config.ts`), the tree clean, `HEAD` = `@{u}` = `7985347cf`, CI green, and no rc.4 tag on either side: `git -C <worktree> tag -a v11.2.0-rc.4 -m "glass-ui v11.2.0-rc.4"`. Tag object `7b5dd3f07a1d5bc7c539fa0fab9056a99abe667d`, commit `7985347cf7e4c5116e62a9e6245608c1549ab0fc`. Pushed at 23:03:24 (`ls-remote` shows both).

### R5. Release run and the registry

- **release.yml run 47476568340** on `v11.2.0-rc.4` (04:03:26Z to 04:06:34Z, 23:03 to 23:06 here): success on every step (tag matches version, typecheck, build, verify:package, demo dist build, test, OIDC npm, dist-tag, publish). The dist-tag step: "publishing 11.2.0-rc.4 as next (registry latest: 11.1.4)". Publish: `npm publish --ignore-scripts --access public --provenance --tag "next"`; "Signed provenance statement with source and build information from GitHub Actions"; transparency log https://search.sigstore.dev/?logIndex=4263903777; 921 files.
- **The registry document** (`registry-wait.sh`, read at 23:09; publish time 2026-12-05T04:09:37.814Z):
  - integrity `sha512-9yfQVncTI95EEcXwB/puqMf4oNYwJ38BnT8XcgIJfAARotXcdQwN13QVi6c4t6h9R9VZIY0Rop/NiR8DdIEU3Q==`;
  - shasum `2274f6ffccfce68702814379415bbddbca8e6054`;
  - dist-tags: `next` 11.2.0-rc.4, `latest` 11.1.4, `release-10` 10.1.6;
  - attestations: npm publish v0.1 and SLSA provenance v1.
- **The tarball URL** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.2.0-rc.4.tgz` answered 200 at 23:09:55. Downloaded: sha1 and sha512 equal the document's shasum and integrity (`rel4r/registry-wait.log`).
- The local pack of `a1f55e7a0` (R2) read `sha512-me78vK3h…xMxZow==`, shasum `a6d3b2cc`; release.yml packs its own build, so the registry's differs, as noted for step 5 above.
- **deploy-demo.yml run 47476855631** (workflow_run after the release, 04:06:37Z to 04:06:55Z): success, and it deployed nothing, by design: its release-line step skips a tag that is not a plain vX.Y.Z ("tag 'v11.2.0-rc.4' is not a plain vX.Y.Z: nothing was deployed"); every build and deploy step skipped. Nothing was deployed from this Mac.

### What was not run

- Exits parts 1 to 3 in the four projects: the row reaches none of their cells (R3). The first seat's runs on `b172fbfed` stand for them.
- The pixel floors (`substrate-paints-color.spec.ts`, the GPU lane) and the routed demo's boot-and-paint probe: the row touches no canvas, the aurora's and the Blob's included. `dist-demo/` was rebuilt for the boot-graph gate, but the probe was not re-run on it.
- `slider-spectrum-fallback.spec.ts`: it writes its screenshots into `docs/tranches/AY/audit/visual/`, a tracked path, so a run would dirty the release tree before the tag. It reads the knob's own radius and the spectrum's corner shape; the plates change neither, and the spectrum draws none.
- The other tests-visual specs that mention a slider (`release-10-1-5-critic-*`, `glass-cohesion`, `motion-*` and the rest): outside the release chain and not in this brief.
- `npm run typecheck` locally: ci.yml run 47469433351 and release run 47476568340 each ran it green on this head.
- rc.3's own transform cell as a B leg: the first seat's A-B-A has it (pass, both desktop engines); the B legs here ran the changed cell.
- Real Safari, an iPhone or iPad, Firefox: none. WebKit is Playwright's build 2287. No headed browser, no screen capture.

### Cleanup

- Removed from the worktree before the tag: the three wrapper files. The tree is clean at `7985347cf`; `dist/`, `dist-demo/` and `tests-visual/test-results/` hold this seat's build and run outputs and are ignored.
- Deleted at 23:10:39, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `rel4r/rc3-tree` (578 MB), `rel4r/vite-cache-rc4` (11 MB), `rel4r/vite-cache-rc3` (10 MB).
- Kept in `~/.dev-logs/glass-1120/rel4r/`: every log and JSON report, the pack of `a1f55e7a0` (`pack-r2/`), the registry tarball (`registry-tgz/`), the registry readings, and the scripts (`ratchet.sh`, `chain-r.sh`, `chain-aba.sh`, `aba.sh`, `aba-sl.sh`, `still.mjs`, `registry-wait.sh`).
- No server, browser or chain of this seat is left running (checked at 23:03). Every run went through the guard; the waits were queue waits for a heavy slot or the webkit lock, and none was refused. No `git fetch`. Nothing was committed in the main checkout, and no letter was sent.
