# 11.2.2: the release record

The release seat, 2026-12-08, from 06:19:22 to 07:18 (times are this Mac's, EST, from `date`;
GitHub's times are UTC, marked Z). Model: claude-opus-5-5, asserted at the start. This is the
seat's first attempt: this folder and `~/.dev-logs/glass-1122/rel-final/` were empty at 06:19:22.
Logs, scripts and readings are in `~/.dev-logs/glass-1122/rel-final/` (`steps.log` holds each
step's line as it ran). Every build, test, probe and browser run went through
`~/.claude/guard/guarded` with an explicit `--timeout`, and through the seat's own slot
(`seat.sh`), so no two of the seat's heavy runs overlapped; none was refused or stopped. The
kernel zone read 526,591 raw elements at 06:10:34 and 526,648 at 07:16:46.

**11.2.2 is on npm as `latest`, with provenance, and the demo is deployed from CI.**
release/11.2.2 is merged into master; master is not pushed.

## Step 1. Check (06:19:42 to 06:19:51)

- `/Users/mkbabb/Programming/.glass-release-1122` on `release/11.2.2` at
  `6f79d9e95576df33956c35c0c48393fc491660e5`, `git status --porcelain` empty; a sparse checkout
  without `docs/tranches`, except the five files under it that the gates read.
- `git ls-remote origin`: no `refs/heads/release/11.2.2`; tags up to `v11.2.1` (`483db65a9` on
  `fd26daf23`), no `v11.2.2`. No local `v11.2.2`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.2.1, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- `package.json` 11.2.2; `.bundle-ratchet` 3284202. `v11.2.1` is an ancestor of the head, 16
  commits under it, every one authored by Mike Babb.

Result: pass.

## Step 2. The date (06:20:11 to 06:20:15)

CHANGELOG's line 3 read `## 11.2.2 — 2026-12-07`; `date` gave 2026-12-08. One commit on top,
which changes that line and nothing else (`CHANGELOG.md`, 1 insertion, 1 deletion):
`3dcbcec546ba9d1ca453881c4586bf1013a3f2fa` `docs(changelog): 11.2.2 is dated the day it
publishes`, parent `6f79d9e95`. No commit on the branch was amended, rebased or dropped. No test
reads the heading's date; the heading's length is unchanged.

Result: pass. The head is `3dcbcec54`, 17 commits over `v11.2.1`.

## Step 3. Private paths and ids (06:20:30 to 06:21:17)

`git log -p --binary v11.2.1..HEAD` (`step3-show.txt`, 4,853 lines; its added lines in
`step3-added.txt`) and the 17 messages (`step3-messages.txt`, 249 lines, read whole). 28 files
change: 13 in `src/`, 11 in `tests/`, and `.bundle-ratchet`, `CHANGELOG.md`, `package.json`,
`package-lock.json`. No binary. `tests-visual/` has no change since `v11.2.1`.
- `grep -E 'O41|O62|daraksha-[^ ]*\.png'` over the diffs and messages: no hit. `daraksha`,
  `/Users/`, `.dev-logs`, `docs/tranches`: no hit.
- The register lint (`register-lint.pattern`) over the messages and CHANGELOG's 11.2.2 section
  (`step3-changelog-1122.md`, 73 lines): no hit.
- Internal ids, with the 11.2.1 seat's two patterns (`id-codes.pattern`, `id-words.pattern`,
  copied into `rel-final/`) and the families `tests/docs/consumer-prose.test.ts` holds (change
  ids, work-item ids, band ids, release-line codes, record vocabulary). In CHANGELOG's 11.2.2
  section: none. In the messages, recorded and not rewritten:
  - `69f12f2c0` (`chore(build): bundle-ratchet rebind 3274331 -> 3285856`), its subject: "+9579
    as its lane measured the row".
  - `ad5ea2b5a` (`test(boot-graph): the byte ceiling follows ...`), its body: "as its lane read
    the row's build".
  - `19218a4da` and `6f79d9e95` (the run-press glide case), their bodies: "Over the row before
    the hold" and "over the row before the hold".
  - `278cafbdd`'s "the pointer's record" is prose, not an id.
- In the added lines (tests only; the package ships `dist/` and `MIGRATION.md`):
  `tests/components/custom/dock/g-dock-lattice.test.ts` names "the owner, 2026-12-07" three
  times (from `57e24e864` and `afc09b646`), and `tests/gates/boot-graph.test.ts` carries "its lane
  read the row's build". The `id-codes` hits in the added lines are upper-case prose ("AT",
  "THE") in run.css comments and tests. No `.only`, `debugger` or `console.log` is added; the one
  `console.warn` is the run's documented one-time warning.

Result: pass, with the messages above recorded.

## Step 4. The battery on `3dcbcec54`

The scripts are 11.2.1's, copied and adapted into `rel-final/`: `chain.sh` (chain-a.sh's six
steps, then chain-b.sh's floors with the pixel-floor wrapper inline, the renderer read, the demo
probe and the eight Chromium exits parts), `x-project.sh` (chain-b.sh's exits loop for one
project), `seat.sh` (from `land-1122/tools/seat.sh`, with a stale-holder check), `aba.sh`,
`pf-renderer.mjs`, `demo-probe.mjs` and `registry-wait.sh`. The 11.2.1 ones are unchanged. The
private-cache wrappers (`driver/private-vite-cache/`) were copied in untracked at 06:23:25, cache
`rel-final/vite-cache-final`. They lie outside every input of the non-browser steps (typecheck
reads `src/`, `demo/` and `tests/`).

The WebKit parts were queued first: two `guarded --exclusive webkit --timeout 60` calls at
06:23:29 and 06:23:33, one per project, each running its four parts as four Playwright processes
(`x-project.sh`), behind three other sessions' waiters. Holding the engine's lock, they took the
seat at 06:26:49 (after the unit run) and 06:33:36 (straight after the first), and the chain's
next step, verify:package, waited for both.

### 4a. release.sh's steps (`chain.sh`, 06:23:59 to 06:42:05)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- seat.sh npm run demo:dist:build` | rc 0 (06:23:59 to 06:24:45) |
| prepublishOnly, 1 | `guarded --timeout 20 -- seat.sh npm run typecheck` | rc 0, no error |
| prepublishOnly, 2 | `guarded --timeout 20 -- seat.sh npm run build` | rc 0 |
| prepublishOnly, 3 | `guarded --timeout 45 -- seat.sh npx vitest run --maxWorkers=2` | rc 0: 362 files, 3,171 passed, 5 expected fail (3,176) (06:25:10 to 06:26:50) |
| verify:package | `guarded --timeout 15 -- seat.sh npm run verify:package` | rc 0, CLEAN (06:40:43 to 06:41:00, after the WebKit batches): 197 claims, 471 declarations; ratchet 3,284,202 equal to the pack's unpacked bytes, no increase; roster 292 = 292; pack 1,182,814 B |
| test:browser | `guarded --timeout 30 -- seat.sh npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 10 files, 126 passed |

The unit and browser counts equal the landing's head reads (`land-1122/LANDING.md`: 362 files,
3,171 passed and 5 expected; 10 files, 126 passed). `.published-roster` is unchanged since
`v11.2.1`, and the roster does not move. After the steps the tree held only the two untracked
wrappers.

### 4b. The pixel floors on the GPU lane (06:42:05 to 06:43:15)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on the private cache. The GPU read is the one named need for it.
`guarded --timeout 20` each; the wrapper was removed after the third.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.1 to 240.3 over the default and ten presets (floor 8); Blob coverage 0.178 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 on every preset, Blob 0.000; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 06:43:15 to 06:43:42, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)".

### 4c. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 06:43:42 to 06:44:29, rc 0)

`vite preview` of the `dist-demo/` built in 4a at `3dcbcec54` (port 59234), Playwright's default
headless shell with ANGLE Metal, one browser, a context per route, all closed in `finally`. The
eleven routes 11.2.1 read, at 1440 by 900: every route 200 with its title and lede, no console
error, no page error, no console warning; 15 canvases, every one drawing (luminance spread 7.3 to
25.6, 10 to 124 colour bins). The preview server stopped with the probe.

### 4d. gate:exits, all 16 parts (06:26:49 to 06:59:36)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts`,
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium: one `guarded --timeout 60` call per part;
WebKit: one `guarded --exclusive webkit --timeout 60` call per project. Run past any failure;
there was none.

| project | part 1 | part 2 | part 3 | part 4 | times |
| --- | --- | --- | --- | --- | --- |
| webkit-phone | 25 passed, 16 skipped | 33, 11 | 27, 17 | 16, 2 | 06:26:49 to 06:33:32 |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 06:33:36 to 06:40:43 |
| chromium-phone | 38, 3 | 33, 11 | 41, 3 | 17, 1 | 06:44:29 to 06:52:46 |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 06:52:52 to 06:59:36 |

All 16 parts rc 0. Each report (`x-<project>-<part>.json`) equals 11.2.1's on expected and
skipped (`glass-1121/rel-final/x-*-{1,2,3}.json` and `x2-*-4.json`), with 0 unexpected, 0
flaky and no retry. The one-minute load was 4.6 to 9.8 over the parts.

### 4e. A-B-A

No cell failed, so no A-B-A ran and no v11.2.1 archive was made. `aba.sh` stands ready in
`rel-final/`.

Result of step 4: pass, no regression.

## Step 5. Publish

- **The branch.** `git -C /Users/mkbabb/Programming/.glass-release-1122 push origin
  HEAD:release/11.2.2`, 06:59:56 to 07:00:00: `[new branch]` at `3dcbcec54`. The ssh agent held a
  key, so `ssh-add` was not needed. **ci.yml run 48055165240** on `3dcbcec54` (push),
  12:00:03Z to 12:03:51Z: success (npm ci, typecheck, demo:dist:build, build, test).
- **The tag.** The two wrappers removed at 07:04:20 (`.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts`); the tree clean; `package.json` 11.2.2;
  `dist/index.d.ts` present; HEAD = origin's `release/11.2.2` = `3dcbcec54`; no `v11.2.2` on
  either side; no process of the tree running. At 07:04:25,
  `git -C /Users/mkbabb/Programming/.glass-release-1122 tag -a v11.2.2 -m "glass-ui v11.2.2"`
  (release.sh's message): tag object `ce8a5004a767b24151e790087736e4551467aa98`, commit
  `3dcbcec546ba9d1ca453881c4586bf1013a3f2fa`. `git push origin v11.2.2`, 07:04:26 to 07:04:27;
  `ls-remote` shows both.
- **release.yml run 48055912184** on `v11.2.2`, 12:04:29Z to 12:09:10Z: success on every step
  (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC npm,
  dist-tag, publish). The dist-tag step: "publishing 11.2.2 as latest (registry latest:
  11.2.1)", as `node scripts/dist-tag.mjs 11.2.2 11.2.1` gives here (`latest`). Publish: `npm
  publish --ignore-scripts --access public --provenance --tag "latest"`; 929 files; "Signed
  provenance statement with source and build information from GitHub Actions"; transparency log
  https://search.sigstore.dev/?logIndex=4298690062; "+ @mkbabb/glass-ui@11.2.2" at 12:09:05Z.
- **The registry** (`registry-wait.sh 11.2.2`, under `guarded --light --timeout 40`, 07:09:43 to
  07:13:36; the document's time for 11.2.2 is 2026-12-08T12:13:14.680Z):
  - integrity `sha512-AThkyo0K/faP9NOiV6w5BNVRjYdGsamkDW49WF0wy1KRXW5vsTkE/Y1/Y04JJjTOLemtfkvtG+JGtnAuh2WbJg==`;
  - shasum `7c6fb13ed841f140c30517781aa3d4d099a9d251`;
  - dist-tags: `latest` 11.2.2, `next` 11.2.0-rc.5, `release-10` 10.1.6 (none changed by hand;
    read again at 07:17:11);
  - attestations: npm publish v0.1 and SLSA provenance v1 (`rel-final/attestations.json`).
- **The tarball URL** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.2.2.tgz`
  answered 200 at 07:13:31. Downloaded (`rel-final/registry-tgz/glass-ui-11.2.2.tgz`): sha1 and
  sha512 equal the document's shasum and integrity; 929 entries, 3,284,202 B unpacked (the
  ratchet's figure), 1,183,309 B tarball (the local pack read 1,182,814 B; the two packs compress
  differently, as 11.2.1's did); its `package.json` reads 11.2.2.
- **The bytes, as the pack reads them** (`land-1122/tools/bytes.py` on the published 11.2.1 and
  11.2.2 packages, unpacked; `step7-bytes-published.txt`): 3,274,331 B to 3,284,202 B unpacked
  (+9,871); every script +8,223 B raw, +2,403 B gzipped; `dist/dock.js` +7,660 B, +2,155 B
  gzipped; it and its three imports (`constants` +138, `focus` +89, `exitClock` +41 gzipped)
  +2,420 B gzipped; `run.css` +420 B (+89 gzipped), `touch-floor.css` −28 B (+4 gzipped). The
  same to the byte as the landing's read of the release head (`LANDING.md`, Bytes).
- **deploy-demo.yml run 48056711272** (workflow_run after the release), attempt 1, 12:09:13Z to
  12:14:36Z: success. Its release-line step read `latest` 11.2.1 on tries 1 to 16 (12:09:24Z to
  12:13:12Z), then "npm latest = 11.2.2: deploying v11.2.2" at 12:13:28Z; it built `3dcbcec54`
  (`TAG: v11.2.2`), deployed to Cloudflare Pages (https://cf5948da.glass-8m7.pages.dev), and read
  back "lineage PASS: a Production deployment references 3dcbcec." and "served-build PASS:
  https://glass.babb.dev/ serves the built asset set (60 in the index, 431 in dist-demo/assets),
  the 3 icon files and a deep link, with the built headers, an immutable hit, the icons at their
  root names, a 404 no-store miss the edge did not cache and a 404 no-store root miss". No rerun
  was needed. The run used the workflow file on origin's master (`468f382cf`), as a workflow_run
  run does. Nothing was deployed from this Mac.

Result: pass. 11.2.2 is on npm as `latest` with provenance.

## Step 6. Merge (07:15:30 to 07:15:31)

In the main checkout (`master` at `8f177b592`, no operation in progress, nothing staged; its
three modified record files and its 737 untracked files overlap none of the 28 paths
release/11.2.2 changes from the merge base `fd26daf23`, and master changed no path outside
`docs/` since it): `git -C /Users/mkbabb/Programming/glass-ui merge --no-ff release/11.2.2 -m
"Merge release/11.2.2 (v11.2.2) into master"`, rc 0, no conflict. Merge commit
`dba0f77190279fbb81f95f9643e9f78a48eaa0a6` (parents `8f177b592` and `3dcbcec54`); outside
`docs/`, master now equals release/11.2.2. The three modified record files stay modified.
**master is not pushed**: 491 commits ahead of `origin/master` (`468f382cf`), held for the
owner.

Result: pass.

## The letters (main checkout, not committed)

`land-1122/SITES.md`, after 11.2.2 reached `latest`:
- The four letters' opening lines that named 11.2.2 the next release now say it is published:
  Home Assistant's (line 73), the invitation's (line 185), atlas's (line 238) and the other sites'
  (line 294).
- The bytes now cite the published package: the file's opening paragraph (lines 9 to 11), the
  invitation's note (lines 157 and 158) and its letter's step 3 (lines 198 to 203). The figures
  stand, since the published package reads the same bytes as the release head.
- Nothing else in the file changed. No letter was sent. `register-lint.pattern` finds nothing in
  the file or in this record.

## Left and deleted

- Deleted at 07:16:57, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final` (11 MB, the private Vite cache of the exits parts and the floors)
  and `rel-final/registry-tgz/x1122` (5.6 MB, the published tarball unpacked for the bytes read;
  the `.tgz` is kept).
- Removed from the release worktree: `tests-visual/.rel-pf.config.ts` after the floors (06:43),
  and the two exits wrappers before the tag (07:04:20).
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1122`, on
  `release/11.2.2` at `3dcbcec54`, clean; its ignored `dist/` and `dist-demo/` (built at
  `3dcbcec54` in 4a), `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's
  build and run outputs, and `node_modules` is the link to the main checkout's. It is the only
  `.glass-release-*` worktree `git worktree list` shows. The branch `release/11.2.2` stays, local
  and on origin.
- Kept in `~/.dev-logs/glass-1122/rel-final/` (5.6 MB): `steps.log`, the step 3 dumps and
  patterns, every chain and part log and JSON report, the floor reports, the renderer and demo
  probe readings, the CI, release and deploy watch logs and run logs, the registry document and
  tarball, the attestations, the bytes read, the merge lists, and the scripts.
- No server, browser or script of this seat is running (checked at 07:16:46; `seat.lock` gone).
  The WebKit, Home Assistant and port-4180 processes running then belong to other sessions. The
  pushes were the branch and the tag; master was not pushed.
