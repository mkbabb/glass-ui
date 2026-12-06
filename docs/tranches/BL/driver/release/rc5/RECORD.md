# 11.2.0-rc.5: the release record

The release seat, 2026-12-05, from 23:26 (times are this Mac's, EST, from `date`). Model: claude-opus-5-5.

Tree: the release worktree `/Users/mkbabb/Programming/.glass-release-1120`, branch `release/11.2.0`, at `3c9481d29` when the seat began (clean, equal to origin, ci.yml green on it), ten rows past `v11.2.0-rc.4` (`7985347cf`): the detented sheet's whole slide (`6c1f96f17`), the dock's reduced-motion fade (`a763218bb`), the dock's capsule (`a3201a55f`), the springs' frame step (`a3ef59df9`), the Dialog's origin (`4db900890`) and its shared origin module (`76414be25`), the touch press (`90cb12268`), the shadow-root trigger (`544f552aa`), the run mark's seat rule (`bd36094db`) and the caption floor (`3c9481d29`). Logs, scripts and readings: `~/.dev-logs/glass-1120/rel5/`.

## Step 1. CHANGELOG and version: `f13257fad`

- `## 11.2.0-rc.5 — 2026-12-05` added above rc.4's section. It opens with "The fifth candidate for 11.2.0: rc.4 with the additions below. Nothing is removed or renamed." and has nine bullets, one per change, built from the ten commits' bodies and the rows' LANDING lines (sheet-rows, dock-rail, capsule-slot, atlas-minor, dock-press-1204, menu-shadow-1204, run-mark-1205). The Dialog's two commits share a bullet.
- The critic corrections, as taken:
  - **The touch press.** No "is never sent"; "a scroll that folds it"; the three older mouse cases named (a press dragged off the dock and released there, a pick made by pressing a menu's trigger and releasing on its item, and a fold by a press outside or by the idle wait after either), with what they left (a control drawn beside the folded dock, or the dock's other seats dead to a press).
  - **The run mark.** A current link in a wrapper of the site's own "is marked when the link itself carries `data-glass-dock-seat`; put it on the link, never on the wrapper". The composite claim reads "a composite in the dock that is not a declared seat", and "no plate under that item" (not "no square plate", the run-mark critic's note).
  - **The dock's Reduce Motion fade.** "a `box-shadow` given in the dock's `style` shows twice during the fade's 140 ms."
  - **The caption floor.** "Below 768 px the caption step floors at 14 px under every pointer ... From 768 px up under a mouse the step is unchanged."
  - **The shadow-root trigger.** The Chromium tap sentence as the menu-shadow critic's F1 gives it (closed, opened, and on the default motion closed once more in the same tap), and "A closed shadow root is not covered."
- New public names, each in its bullet: GlassDock's `#capsule` slot, `--dock-capsule-gap` (default `0.5rem`) and `data-capsule`; Dialog's `origin` (accepted and never read in rc.4, typed `DOMRectReadOnly | null`; now read, and it takes an element) and the type `DialogOrigin` (on `/dialog`; not on the root barrel); useSpringMount's `preset` as a ref or getter, its `hold` option and the returned `lead`. The dock fade's copies carry `[data-copy]`, named as the dock-rail LANDING line names it. The capsule's `--dock-capsule-px`, `--dock-capsule-reach` and `--dock-capsule-clip` are the measure's own writes, undocumented, and are not named. The sheet row adds `data-slot="modal-scrim"` and drops the undocumented `data-past-edge` (sheet-rows LANDING, Semver); neither is in a README, so neither is named, and "Nothing is removed or renamed" stands for the documented surface.
- Lint: `rg -P -i -f docs/tranches/BL/driver/register-lint.pattern` on the section: no hit. The id scan (`O-`, `G-H`, `GM-`, `M-<n>`, `MB-`, `GR-`, `R<n>`, `row <n>`, lane, tranche, `B<n>`) and `consumer-prose.test.ts`'s seven patterns run on the section: no hit. No line past 90 columns.
- `package.json` and `package-lock.json`'s two root `version` fields set to `11.2.0-rc.5`.
- Commit: `chore(release): 11.2.0-rc.5 — version and CHANGELOG entry`.

## Step 2. Bundle ratchet: `24cb192d1`, CI green

- `ratchet.sh`: `guarded --timeout 20 -- npm run build` on the clean committed tree at `f13257fad` (23:32:05 to 23:32:15, rc 0), then `guarded --light --timeout 10 -- npm pack --ignore-scripts --json --pack-destination rel5/pack-r1` (rc 0). Unpacked content (`tar -xOzf | wc -c`): **3,233,902 B**, equal to npm's `unpackedSize`; 927 entries (rc.4 921: `components/dialog/origin.d.ts`, `components/dock/styles/capsule.css`, `components/sheet/detents/travel.d.ts`, `composables/motion/core/ownAnimation.d.ts`, and the `origin` and `ownAnimation` chunks are new); tarball 1,171,040 B.
- `.bundle-ratchet` 3178230 -> 3233902 (+55,672 B). `guarded --timeout 15 -- npm run verify:package` on that, before the commit: CLEAN, ratchet equal, published-name roster 292 = 292. The roster counts the `./styles` surface's `@theme` tokens and `@utility` classes; rc.5's new names (a slot, a component token, an attribute, a type and three composable fields) are none of those, so it does not move.
- Commit: `chore(build): bundle-ratchet rebind 3178230 -> 3233902 (+55672 B: rc.5's dock capsule, the dock's reduced-motion fade, the Dialog's origin and the spring mount's hold and lead, the springs' frame step, the detented sheet's whole slide, the run mark's seat rule, the touch press's release, the shadow-root trigger fix and the narrow window's caption floor; measured by npm pack after the committed-tree build at f13257fad)`.
- Both commits pushed at 23:33:20 (`3c9481d29..24cb192d1`). **ci.yml run 47608789132 on `24cb192d1`: success** (04:33:22Z to 04:35:42Z).

## Step 3. release.sh's steps, one at a time

### 3a. Before the browsers (`chain-a.sh`, head `24cb192d1`, tree clean)

Each through `~/.claude/guard/guarded` (heavy). No queue wait; none refused.

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- npm run demo:dist:build` | rc 0 (23:33:32 to 23:33:38) |
| prepublishOnly, 1 | `guarded --timeout 20 -- npm run typecheck` | rc 0, no error |
| prepublishOnly, 2 | `guarded --timeout 20 -- npm run build` | rc 0 |
| prepublishOnly, 3 | `guarded --timeout 45 -- npx vitest run --maxWorkers=2` | rc 0: 345 files, 3,008 passed, 5 expected fail (23:34:18 to 23:36:31) |
| verify:package | `guarded --timeout 15 -- npm run verify:package` | rc 0, CLEAN; ratchet 3,233,902 equal; roster 292 = 292 |
| test:browser | `guarded --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 3 files, 42 passed |

prepublishOnly ran as its three commands, so the unit suite could take `--maxWorkers=2`.

### 3b. The pixel floors, on the GPU lane (`chain-b.sh`)

The floors need a real GPU: the spec reads the aurora and the Blob back from the live WebGL2 path, and on SwiftShader the Blob's ceiling reads 0.997 where Metal reads about 0.29 (`substrate-paints-color.spec.ts:664`). So they ran on **Chrome for Testing** (Playwright's channel `chromium`, new headless) with the project's own flags `--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu --ignore-gpu-blocklist`, through an untracked wrapper, `tests-visual/.rel-pf.config.ts` (the base config with the `chromium-headless-new` project's `channel` set to `chromium`, its dev server through `.rel-vite.config.ts` on a private cache). This is the one named need for full Chrome for Testing in this seat.

| floor | command | result |
| --- | --- | --- |
| green | `guarded --timeout 20 -- env PI_REPORT=.cache/pi-report-green.json npx playwright test -c .rel-pf.config.ts substrate-paints-color.spec.ts --project=chromium-headless-new --workers=1`, then `node pi-gate-verify.mjs --expect=green` | 3 passed; GREEN. Aurora mean channel 102.1 to 240.1 over the default and ten presets (floor 8); Blob coverage 0.178 in both cells (floor 0.1, ceiling 0.7) |
| planted | the same with `PI_PLANT=all`, then `--expect=planted-red --floors=aurora,blob --plant=all` | aurora 0.0 on every preset, Blob 0.000; 2 failed, 1 passed; the verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood | `PI_PLANT=blob-flood ... -g 'blob keeps'`, then `--expect=planted-red --floors=blob-ceiling --plant=blob-flood` | Blob 1.000, past the 0.7 ceiling, 1 failed; the verifier: "1 floors RED-ed ... the floors bite" |

Times 23:37:59 to 23:39:19. Reports: `rel5/pf-pi-report-{green,planted,flood}.json`, logs `rel5/b-pf-*.log`.

A separate read on the same binary and flags (`pf-renderer.mjs`, `guarded --timeout 5`, 00:19:37 to 00:19:41, rc 0): Chrome for Testing 149.0.7827.55, `UNMASKED_RENDERER_WEBGL` = "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)". The spec masks that extension in its own page, so the renderer is read beside it (`rel5/pf-renderer.log`).

### 3c. gate:exits, all 16 parts (`chain-b.sh`)

`release-11-1-1/gate.sh`'s four parts and four projects, one Playwright process each, run past any failure, each through an untracked wrapper, `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts` (the templates in `driver/private-vite-cache/`, a private cacheDir `rel5/vite-cache-rc5`, `optimizeDeps.entries: ["index.html"]`). `GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium parts: `guarded --timeout 60`. WebKit parts: `guarded --exclusive webkit --timeout 60`. The four webkit-phone parts each waited on the webkit lock behind other sessions' runs (part 1 about 2.7 min, part 2 about 4.7 min); a wait, not a refusal. One JSON report per part: `rel5/x-<project>-<n>.json`; logs `rel5/b-x-<project>-<n>.log`; summary `rel5/b-summary.txt`.

| project | part 1 | part 2 | part 3 | part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 38 passed, 3 skipped | 33 passed, 11 skipped | 41 passed, 3 skipped | 17 passed, 1 skipped |
| chromium-desktop | 29 passed, 12 skipped | 43 passed, 1 skipped | 44 passed | 18 passed |
| webkit-phone | 25 passed, 16 skipped | 33 passed, 11 skipped | 27 passed, 17 skipped | 16 passed, 2 skipped |
| webkit-desktop | 29 passed, 12 skipped | 43 passed, 1 skipped | 44 passed | 18 passed |

Times 23:39:19 to 00:19:15, load 6.8 to 14.6. **Every part rc 0: 498 passed, 90 skipped, 0 failed, 0 flaky, no retry** (each report's `stats`: `unexpected` 0, `flaky` 0). The counts equal rc.4's in every part (parts 1 to 3 as rc.4's first seat read them on `b172fbfed`, part 4 as its resume seat read it on `7985347cf`, after the slider press row). The skips are the spec's own (phone forms, outside presses Playwright WebKit's tap cannot make, and the like). `tests-visual/` has no change between `v11.2.0-rc.4` and this head, so the cells are rc.4's cells.

## Step 4. A-B-A: none due

No cell failed on rc.5, in any part or project, so no cell had an A-B-A. The archive of `v11.2.0-rc.4` was prepared for it at 23:38 (`git archive v11.2.0-rc.4` without `docs/tranches/`, its own git root, `node_modules` linked, `rel5/rc4-tree`, 647 MB) with its script (`rel5/aba.sh`: rc.5, rc.4, rc.5, each guarded, WebKit under `--exclusive webkit`, each tree on its own private cache), and was deleted unused. No regression.

### 4b. The built demo boots and paints

`demo-probe.mjs`, `guarded --timeout 10` (a browser run; 00:19:48 to 00:20:35, rc 0): `vite preview` of the `dist-demo/` built in 3a at `24cb192d1` (port 64882), Playwright's default headless shell with ANGLE Metal, one browser, a new context per route, everything closed in `finally`. Eleven routes at 1440 × 900: `/`, `/substrates`, `/substrates/aurora`, `/substrates/blob`, `/substrates/fourier-field`, `/containers/command`, `/containers/dialog`, `/containers/sheet`, `/dock`, `/dock/capsule` (the capsule's new story) and `/dock/nav`. Every route 200 with its title and lede, **no console error, no page error and no console warning**, and every canvas draws: 15 canvases in all, luminance spread 7.3 to 25.6 and 9 to 123 colour bins each (a blank canvas reads near 0 and 1). Renderer "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)". Reading: `rel5/demo-probe.json`. The preview server stopped with the probe; the port was free after.

## Step 5. Tag and publish

### 5a. Tag: `v11.2.0-rc.5`

At 00:21, with the three wrappers removed (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-pf.config.ts`), the tree clean, `HEAD` = `@{u}` = `24cb192d1`, ci.yml green on it, `package.json` at `11.2.0-rc.5`, `dist/index.d.ts` present, no process of the tree running, and no rc.5 tag on either side: `git -C /Users/mkbabb/Programming/.glass-release-1120 tag -a v11.2.0-rc.5 -m "glass-ui v11.2.0-rc.5"`. Tag object `982d0c78c3f7db4603f497b673671fd5b5103f6a`, commit `24cb192d1c9a67ec7dcd33c3240bb11a473122ba`. Pushed at 00:21:21 (`ls-remote` shows both).

### 5b. Release run and the registry

- **release.yml run 47612668733** on `v11.2.0-rc.5` (05:21:22Z to 05:24:45Z, 00:21 to 00:24 here): success on every step (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC npm, dist-tag, publish). The dist-tag step: "publishing 11.2.0-rc.5 as next (registry latest: 11.1.4)". Publish: `npm publish --ignore-scripts --access public --provenance --tag "next"`; 927 files; "Signed provenance statement with source and build information from GitHub Actions"; transparency log https://search.sigstore.dev/?logIndex=4275024432; "+ @mkbabb/glass-ui@11.2.0-rc.5".
- **The registry document** (`registry-wait.sh`, read at 00:29; publish time 2026-12-06T05:28:50.290Z):
  - integrity `sha512-MTYma1Ney60nRUHtLsQfoqfNqS7NZbofD8PHmwiFWHs2xR39cPrG94XTRpKA6WXLGPjmRU6F9lnhHEqGz1KJPg==`;
  - shasum `b371ffbc1ce02a3b44ec1cd643bbc90b8e69123f`;
  - dist-tags: `next` 11.2.0-rc.5, `latest` 11.1.4, `release-10` 10.1.6;
  - attestations: npm publish v0.1 and SLSA provenance v1 (`rel5/attestations.json`).
- **The tarball URL** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.2.0-rc.5.tgz` answered 200 at 00:29:10. Downloaded (`rel5/registry-tgz/`): sha1 and sha512 equal the document's shasum and integrity; 927 entries and 3,233,902 B unpacked, the ratchet's figure. The document's publish time, 05:28:50Z, is about four minutes after the publish step's "+ @mkbabb/glass-ui@11.2.0-rc.5" (05:24:42Z); the script waited on the document, not on `npm view`.
- The local pack of `f13257fad` (step 2) read integrity `sha512-9cAmdOOJ…K5REg==`, shasum `f25812fd`, with the same 927 entries and unpacked bytes; release.yml packs its own build, so the integrity differs.
- **deploy-demo.yml run 47612958746** (workflow_run after the release, 05:24:51Z to 05:25:03Z): success, and it deployed nothing, by design: its release-line step skips a tag that is not a plain vX.Y.Z ("tag 'v11.2.0-rc.5' is not a plain vX.Y.Z: nothing was deployed."); every build and deploy step skipped. Nothing was deployed from this Mac.

## What was not run

- An A-B-A: no cell failed (step 4).
- `scripts/release.sh` itself: its regex rejects a prerelease, so its steps ran one at a time, as for rc.1 to rc.4. `npm run prepublishOnly` as one command: run as its three commands, for the worker bound. `npm -w tests-visual run gate:pixel-floor*` and `gate:exits` as written: run as their commands through the private-cache wrappers (the floors on the Chrome for Testing lane).
- The release-sh comment's human pre-tag paint review items other than the routed demo's boot and paint (the visual suite's other specs, the real-Safari var()-blur and device rows, the gestalt sweep): not in this seat's brief.
- Real Safari, an iPhone or iPad, Firefox: none. WebKit is Playwright's build 2287 (the exits config's `webkit-2287.config.ts`). No headed browser, no screen capture, no safaridriver.

## Notes for the orchestrator

- The section is dated 2026-12-05, the date it was written and committed (23:31); the tag and the publish fell after midnight, on 2026-12-06.
- "Nothing is removed or renamed" holds for the documented surface. The sheet row drops `data-past-edge` from the sheet, an attribute no README names (sheet-rows LANDING, Semver); the section does not mention it.
- The dock fade's bullet says a `box-shadow` in the dock's `style` shows twice during the fade, with no promise of a fix; the dock-rail LANDING books the cure for 11.2.1.

## Cleanup

- Removed from the worktree before the tag: `.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-pf.config.ts`. The tree is clean at `24cb192d1`; `dist/`, `dist-demo/`, `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's build and run outputs and are ignored.
- Deleted at 00:21:00, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `rel5/rc4-tree` (579 MB, never used) and `rel5/vite-cache-rc5` (11 MB).
- Kept in `~/.dev-logs/glass-1120/rel5/` (5.4 MB): every log and JSON report, the pack of `f13257fad` (`pack-r1/`), the registry tarball (`registry-tgz/`), the registry readings and attestations, and the scripts (`ratchet.sh`, `chain-a.sh`, `chain-b.sh` with the pixel-floor wrapper inline, `aba.sh`, `demo-probe.mjs`, `pf-renderer.mjs`, `registry-wait.sh`).
- No server, browser or chain of this seat is left running (checked at 00:29). Every run went through the guard; the only waits were the webkit lock's, and none was refused. The kernel zone read about 1,550 raw elements at the seat's start. No `git fetch`: the two pushes and `ls-remote` only. Nothing was committed in the main checkout, and no letter was sent.
