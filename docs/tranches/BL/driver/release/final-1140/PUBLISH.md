# 11.4.0: the release record

The release seat, 2026-12-21, from 08:02:48 to 09:11 (times are this Mac's, EST, from `date`).
Model: claude-opus-5-5, asserted at the start. This is the seat's first attempt: this folder and
`~/.dev-logs/glass-1140/rel-final/` were empty at 08:02:48. Logs, scripts and readings are in
`~/.dev-logs/glass-1140/rel-final/` (`steps.log` holds each step's line as it ran). Every build,
test, probe and browser run went through `~/.claude/guard/guarded` with an explicit `--timeout`
(through `g.sh`) and through the seat's own slot (`seat.sh`), so no two of the seat's heavy runs
overlapped. The kernel zone read 12,228,668 raw elements at 08:02:54 and 12,602,970 at 09:09:18;
no run was refused for it or for the disk (`disk-waits.log` is empty).

**The release stopped at step 4.** The exits gate's part 1 fails on the phone projects in 11
cells. Ten of them fail on every candidate run and pass on every v11.3.1 run in the A-B-A, so
under step 4's rule they are regressions. Nothing was pushed, tagged or published. npm still reads
`latest` 11.3.1, `next` 11.2.0-rc.5 and `release-10` 10.1.6 (09:09:15). Master was not merged.

## Step 1. Check (08:03:03 to 08:03:16)

- `/Users/mkbabb/Programming/.glass-release-1140` on `release/11.4.0` at
  `cc6edbad5c7430cb9a0a2248b0593be6dd753881`, `git status --porcelain` empty; a sparse checkout
  without `docs/tranches` (the five files the gates read). `v11.3.1` is an ancestor of the
  head, 113 commits under it.
- `git ls-remote origin` (`step1-ls-remote.txt`): no `refs/heads/release/11.4.0`, no `v11.4.0`
  (the newest tag `v11.3.1`, `2065e7717` on `6d061ebb1`). No local `v11.4.0`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.3.1, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- `package.json` 11.4.0; CHANGELOG's line 3 `## 11.4.0 — 2026-12-19`; `.bundle-ratchet` 3427087.
- The `docs/precepts` gitlink names `af883ee548a789abc9256ea0ed90b6a7fc795f66` at the head and
  at `v11.3.1`. Precepts' `origin/main` (`ls-remote`) is `af883ee54` itself.

Result: pass.

## Step 2. The commits before the battery (08:03:26)

`date` gave 2026-12-21. One commit on top, no amend:
`e107a816988b748cbab4d463503009d858042e64` "docs(changelog): 11.4.0 is dated the day it
publishes" (CHANGELOG line 3 `2026-12-19` to `2026-12-21`, one line, same length, so the ratchet
holds). It is on the local branch only. If the release goes out on another day, the heading
needs one more commit of the same kind.

Result: pass.

## Step 3. Private paths and ids (08:03:31 to 08:04:55)

`git log -p --binary v11.3.1..HEAD` (`step3-show.txt`, 24,640 lines; added lines in
`step3-added.txt`), the 114 messages (`step3-messages.txt`), the CHANGELOG's 11.4.0 section
(`step3-changelog-1140.md`, 638 lines) and MIGRATION's (`step3-migration-1140.md`, 155 lines).
214 files change (11,340 insertions, 2,588 deletions; 26 added, 1 deleted): 130 in `src/`, 65 in
`tests/`, 4 in `demo/`, 3 in `scripts/`, 1 in `tests-visual/`, 2 in `docs/`
(`docs/design/tunable-anim.md` and the gate file
`docs/tranches/BJ/addenda/2026-07-21-convergent-hardening/GATE-SEMANTIC-ROSTER-C20.json`), and
`.bundle-ratchet`, `.published-roster`, `CHANGELOG.md`, `DESIGN.md`, `MIGRATION.md`, `README.md`,
`package.json`, `package-lock.json`, `vite.library.ts`. No binary, and the gitlink does not move.

- `grep -E 'O41|O62|daraksha-[^ ]*\.png'` over the diffs, the messages and both sections: no hit.
  `daraksha`, `/Users/`, `.dev-logs`, `docs/tranches` and an e-mail address: no hit in the added
  lines or the messages.
- Internal ids, by 11.3.1's four patterns (`id-codes`, `id-words`, `id-test-families`,
  `id-extra`, copied into `rel-final/`) and a read for record words: none in either section
  (`value.js` appears only as the package `@mkbabb/value.js`). The register lint finds nothing in
  either section. In the messages, recorded and not rewritten:
  - `996842654`'s body: "the two names the corners lane's brief adds";
  - `6ede37774`'s body: "Part 1's last item, the readout that stands back ...";
  - `e5d9b7147`'s body: "after each of the landing's rows in turn: ... at part 1's head";
  - `df9374dc1`'s body: "as part 1 measured it, before this release's last lanes";
  - `11d827d9f` and `db59ac59f` name a test "witness".
- In the added lines: a `//` comment in `src/composables/motion/route/routeGrammar.ts:29`
  reads "kept for the spatial morphs the owner ruled" (`145cba511`); the package ships `dist`
  and MIGRATION only, and the build drops the comment. A test comment in
  `tests/components/presentations/presentations.fixture.ts:219` reads "as atlas lays one". No
  `.only`, `debugger` or `console` call is added.

Result: pass, with the messages above recorded.

## Step 4. The battery on `e107a8169` (08:07:36 to 09:06:54)

**The install.** The release worktree's `node_modules` was a link to the main checkout's, which
holds keyframes.js 6.0.0, value.js 4.0.0 and no `@mkbabb/fourier`; the 11.4.0 lock asks for
6.6.1, 4.3.0 and fourier 0.2.0. At 08:07:36 the link alone was removed (`rm` of the link; the main
checkout's tree untouched) and `npm ci` ran in the worktree, as ci.yml installs
(`g.sh --timeout 20 -- npm ci`, 08:07:40 to 08:07:53, rc 0, 183 packages; its `prepare` build gave
generation `8d6451388163…`). Every other package reads the same version as the main checkout's
(vite 8.1.5, vitest 4.1.10, vue 3.5.40, vue-tsc 3.3.7, playwright 1.61.1, typescript 6.0.3).

The scripts are 11.3.1's, copied and adapted into `rel-final/` (the 11.3.1 ones are unchanged):
`g.sh`, `seat.sh` and `x-project.sh` with their paths changed (and `set -e` added to the first
two); `chain.sh` and `wk-batch.sh` with their paths changed; `x-compare.mjs` against 11.3.1's
reports; `aba.sh` against a v11.3.1 archive; `pf-renderer.mjs` unchanged; `demo-probe.mjs` with
11.3.1's twelve routes and four whose parts 11.4.0 changes (`/forms/slider`, `/forms/select`,
`/forms/chip`, `/motion/scroll`); `registry-wait.sh` for 11.4.0 (not run). New: `alone.sh`, which
reads failed cells alone on the candidate. The private-cache wrappers
(`driver/private-vite-cache/`) were copied in untracked at 08:08:10, cache
`rel-final/vite-cache-final`.

**The WebKit lock.** Both WebKit batches were queued first (08:08:14 and 08:08:21, `g.sh
--exclusive webkit --timeout 60`). Another session held the engine's lock; the phone batch took
it and the seat's slot at 08:19:25, the desktop batch at 08:26:57.

### 4a. release.sh's steps (`chain.sh`, 08:08:26 to 08:19:30)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- seat.sh npm run demo:dist:build` | rc 0 (08:08:26 to 08:08:31) |
| prepublishOnly, 1 | `guarded --timeout 20 -- seat.sh npm run typecheck` | rc 0, no error (08:08:31 to 08:08:52) |
| prepublishOnly, 2 | `guarded --timeout 20 -- seat.sh npm run build` | rc 0 (08:08:52 to 08:09:04); generation `8d6451388163…`, part 3's round 2 |
| prepublishOnly, 3 | `guarded --timeout 45 -- seat.sh npx vitest run --maxWorkers=2` | rc 0: 401 files, 3,493 passed, 4 expected fail (3,497) (08:09:04 to 08:11:15) |
| verify:package | `guarded --timeout 15 -- seat.sh npm run verify:package` | rc 0, terminal CLEAN at 11.4.0 (08:11:15 to 08:11:38): 212 claims, 484 declarations, 157 CSS files; roster 297 = 297; ratchet 3,427,087 equal to the pack's unpacked bytes, no increase; pack 1,225,275 B, sha256 `fbaa7661824b…` |
| test:browser | `guarded --timeout 30 -- seat.sh npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 20 files, 545 passed (08:11:38 to 08:19:30) |

Each count is part 3's round-2 reading of `cc6edbad5` (`land-1140-3/LANDING.md`, "The release's
readings" and "The head's readings"): 401 files and 4 expected failures; CLEAN with 212 claims,
484 declarations, 157 sheets, the ratchet equal at 3,427,087; test:browser 20 files, 545 of 545
in Chromium. Part 3 read 3,492 passed and 1 skipped: the skipped test,
`tests/docs/consumer-paths-exist.test.ts`, passes here, since this worktree holds all of `docs/`
outside `docs/tranches` where part 3's tree held CI's eight files. The roster is part 3's 297 of
297 (248 theme names, 49 utilities): 11.3.1's 295 and the two corner roles
`--radius-mark` and `--radius-surface` that `996842654` adds to `.published-roster`.

### 4b. The pixel floors on the GPU lane (08:19:30 to 08:34:44)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on the private cache; the GPU read is the one named need for that channel.
`guarded --timeout 20` each; the wrapper was removed after the third.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.0 to 239.4 over the default and ten presets (floor 8); Blob coverage 0.179 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 to 1.0 on every preset; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 08:34:45 to 08:34:49, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)".

### 4c. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 08:34:49 to 08:35:55, rc 0)

`vite preview` of the `dist-demo/` built in 4a, Playwright's default headless shell with ANGLE
Metal, one browser, a context per route, all closed in `finally`. Sixteen routes at 1440 by 900:
every route 200 with its lede, no console error, no page error, no console warning; 21 canvases
read, every one drawing (luminance spread 7.3 to 56.1, 21 to 125 colour bins). The preview
server stopped with the probe.

### 4d. gate:exits, all 16 parts (08:19:25 to 08:51:36)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts`,
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium: one `guarded --timeout 60` call per part;
WebKit (build 2287, by the gate's own config): one `guarded --exclusive webkit` call per project
(`wk-batch.sh`), queued first. Run past every failure.

| project | part 1 | part 2 | part 3 | part 4 | times |
| --- | --- | --- | --- | --- | --- |
| webkit-phone | **20 passed, 5 failed**, 16 skipped | 33, 11 | 27, 17 | 16, 2 | 08:19:25 to 08:26:23 |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 08:26:57 to 08:34:04 |
| chromium-phone | **27 passed, 11 failed**, 3 skipped | 33, 11 | 41, 3 | 17, 1 | 08:35:56 to 08:44:10 |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 08:44:44 to 08:51:36 |

`x-compare.mjs` (`x-compare.txt`): 14 parts equal 11.3.1's reports on expected, skipped,
unexpected and flaky. The two phone part 1s do not: 11.3.1 read webkit-phone 25 passed and 16
skipped, and chromium-phone 38 passed and 3 skipped, with none failed. No log holds a crash or a
closed page, and no WebKit page ended on a nested colour mix, so no cell needed a read in 2370 or
2388. The landings read part 4 alone, never parts 1 to 3.

### 4e. The failed cells, read alone and A-B-A'd

The v11.3.1 archive: `git archive v11.3.1` without `docs/`, at `rel-final/v1131-tree`, its own
git root, `node_modules` a link to the main checkout's (11.3.1's packages). The failed cells'
specs (`release-11-1-1.spec.ts`, `release-11-1-1-controls.spec.ts`) are the same in both trees.
Each project's cells were read alone on the candidate (`alone.sh`), then A-B-A'd (`aba.sh`,
`EXTRA=2`: 11.3.1, candidate, 11.3.1, candidate, candidate), each leg its own guarded call on its
tree's own private cache (`aba-summary.txt`, `aba-*.log`, `aba-*.json`).

| leg | webkit-phone (5 cells; 2 routes skipped by the spec) | chromium-phone (11 cells) |
| --- | --- | --- |
| candidate alone | 5 failed (08:49:00 to 08:52:02) | 10 failed, the Sheet cell passed (08:53:06 to 08:55:51) |
| A1, 11.3.1 | 5 passed | 10 passed, the Sheet cell failed (load 23.3) |
| B1, candidate | 5 failed | 10 failed, the Sheet cell passed |
| A2, 11.3.1 | 5 passed | 11 passed |
| B2, candidate | 5 failed | 10 failed, the Sheet cell passed |
| B3, candidate | 5 failed (to 08:56:13) | 10 failed, the Sheet cell passed (to 09:06:25) |

**Not a regression, recorded:** `sheet · a detented Sheet rises into place at its rung's size`
(chromium-phone): in the battery no tap at open plus 120 ms hit the close button in twenty; it
failed on 11.3.1's A1 leg the same way and passed on four of five candidate runs.

**Regressions under step 4's rule** (each fails on every candidate run and passes on every
11.3.1 run):

1. `round · a compact SegmentedTabs strip is round-ended on touch` and `· a wide …`, in both
   phone projects: "strip: corner 9 on a 50 px box", the plate and the tabs 6 px on 44 px. The
   cell asks for round ends on touch; 11.4.0 gives controls the 6 px control corner, and a touch
   tab the desktop tab's corner (`f7818e03b`, `26faba0f5`; CHANGELOG "Controls have 6 px
   corners").
2. `form · a dock Select leaves in the form it opened in` (`pick`, `outside`, `escape`,
   `trigger`, `current` in Chromium; `pick`, `escape`, `current` in WebKit): "the phone Select
   opens as a sheet", received `null`. The harness's Select has five options, and 11.4.0 opens a
   Select of seven or fewer at its trigger below 30rem (`b585625e2`; CHANGELOG "A short Select
   opens at its field on a phone"). The cell stops on that line, so its exit claims (form,
   material, backdrop, fill and place on every exit frame) are not read at 390.
3. `glass · a phone Select is glass with its rows at 4.5:1 over a busy ground`, light and dark
   (Chromium; WebKit records and does not read the contrast). The plate, now the anchored one,
   reads `blur(20px)` at alpha 0.22 in light and 0.26 in dark, and the rows read 3.75:1 and
   6.45:1 in light, 3.09:1 and 2.97:1 in dark. 11.3.1's sheet plate read alpha 0.80 and 0.82,
   with rows at 11.05:1 and 13.20:1 in light, 7.61:1 and 6.50:1 in dark. The phone DropdownMenu
   in the same harness keeps alpha 0.80 and 5.79:1 or more in 11.4.0.
4. `glass · a phone Select is solid under reduced transparency` (Chromium only, by the spec):
   the plate's `backdrop-filter` reads `blur(0px) saturate(1.5)` where the cell asks for `none`;
   the alpha line after it is not reached.

Items 1 and 2 are cells written for 11.3's design that 11.4.0 changes by its CHANGELOG. Items 3
and 4 follow from item 2's change too, but each is a reading a phone user sees: a short Select's
rows under 4.5:1 (under 3:1 in dark) over a busy ground, and a plate that is not solid under
reduced transparency. Whether each is accepted, cured in glass or answered by a new cell is the
orchestrator's to rule; the release has not moved past them.

Result of step 4: **stop**. A regression stops the release.

## Steps 5 to 7

Step 5 (push, CI, tag, publish, registry, deploy) and step 6 (the merge) were not run. Nothing
was deployed from this Mac. `land-1140-3/SITES.md` was not edited, since 11.4.0 is not on
`latest`.

## Left and deleted

- Deleted at 09:09:14, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final` (11,966,502 B, the candidate's private Vite cache) and
  `rel-final/vite-cache-1131` (10,844,673 B, the archive's).
- Removed from the release worktree: `tests-visual/.rel-pf.config.ts` after the floors (08:34),
  and the two wrappers (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`) at 09:09:07,
  so `git status --porcelain` is empty.
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1140`, on
  `release/11.4.0` at `e107a8169` (the re-dating commit on `cc6edbad5`, not pushed), clean. Its
  `node_modules` is now the worktree's own install of the 11.4.0 lock (189 MB, ignored), in
  place of the link; the next attempt needs it as it is. Its ignored `dist/` and `dist-demo/`
  (built at `e107a8169`), `tests-visual/.cache/` and `tests-visual/test-results/` hold this
  seat's outputs. No `v11.4.0` tag, local or on origin; no `release/11.4.0` on origin.
- Left in `rel-final/`: `v1131-tree` (30 MB, the v11.3.1 archive for the next A-B-A), `steps.log`,
  the step 1 and 3 dumps and patterns, every chain, part, alone and A-B-A log and JSON report,
  the floor reports, the renderer and demo probe readings, and the scripts.
- No server, browser or script of this seat is running (checked at 09:10:37; `seat.lock` and
  `seat.want` gone, no guard run marker names the seat). No push was made, and master was not
  merged or pushed.
