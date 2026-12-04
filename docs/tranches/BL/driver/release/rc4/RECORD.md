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
