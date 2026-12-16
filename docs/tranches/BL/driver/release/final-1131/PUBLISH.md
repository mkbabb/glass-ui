# 11.3.1: the release record

The release seat, 2026-12-16, from 13:24:25 to 14:21 (times are this Mac's, EST, from `date`;
GitHub's times are UTC, marked Z). Model: claude-opus-5-5, asserted at the start. This is the
seat's first attempt: this folder and `~/.dev-logs/glass-1131/rel-final/` were empty at 13:24:25.
Logs, scripts and readings are in `~/.dev-logs/glass-1131/rel-final/` (`steps.log` holds each
step's line as it ran). Every build, test, probe and browser run went through
`~/.claude/guard/guarded` with an explicit `--timeout` (through `g.sh`) and through the seat's own
slot (`seat.sh`), so no two of the seat's heavy runs overlapped. The kernel zone read 12,498,228
raw elements at 13:24:23 and 13,007,056 at 14:20:12; no run was refused for it or for the disk.

**11.3.1 is on npm as `latest`, with provenance, and the demo is deployed from CI.**
release/11.3.1 is merged into master; master is not pushed.

## Step 1. Check (13:24:42 to 13:24:59)

- `/Users/mkbabb/Programming/.glass-release-1131` on `release/11.3.1` at
  `6d061ebb141723865cdfe9feaaed4b6f291b2cb9`, `git status --porcelain` empty; a sparse checkout
  without `docs/tranches` (the five files the gates read). `v11.3.0` is an ancestor of the
  head, 15 commits under it.
- `git ls-remote origin` (`step1-ls-remote.txt`): no `refs/heads/release/11.3.1`; no
  `v11.3.1` (the newest tag `v11.3.0`, `831c5228c` on `f4f316d1d`). No local `v11.3.1`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.3.0, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- `package.json` 11.3.1; CHANGELOG's line 3 `## 11.3.1 — 2026-12-16`; `.bundle-ratchet` 3351839.
- The `docs/precepts` gitlink names `af883ee548a789abc9256ea0ed90b6a7fc795f66` at the head and
  at `v11.3.0`. Precepts' `origin/main` (fetched, and `ls-remote`) is `af883ee54` itself, so it
  holds the commit; no precepts push was needed.

Result: pass.

## Step 2. The commits before the battery (13:24:59)

`date` gave 2026-12-16, the CHANGELOG heading's date, and the landing's close names no commit
to add. No commit was made; the branch stayed at `6d061ebb1`. `date` read 2026-12-16 again
before the tag (14:07:43).

Result: pass.

## Step 3. Private paths and ids (13:24:59 to 13:26:11)

`git log -p --binary v11.3.0..HEAD` (`step3-show.txt`, 1,064 lines; added lines in
`step3-added.txt`), the 15 messages (`step3-messages.txt`, read whole), and the CHANGELOG's
11.3.1 section (`step3-changelog-1131.md`, 91 lines, read whole). 19 files change (335
insertions, 45 deletions): 11 in `src/` (CSS, one Vue file and the dock's README), 2 in `tests/`,
1 in `tests-visual/`, and `.bundle-ratchet`, `CHANGELOG.md`, `DESIGN.md`, `package.json`,
`package-lock.json`. No binary, and the gitlink does not move.

- `grep -E 'O41|O62|daraksha-[^ ]*\.png'` over the diffs, the messages and the section: no hit.
  `daraksha`, `/Users/`, `.dev-logs`, `docs/tranches` and an e-mail address: no hit in the added
  lines, the messages' bodies or the section.
- The register lint over the messages and the section: no hit.
- Internal ids, by 11.3.0's four patterns (`id-codes`, `id-words`, `id-test-families`,
  `id-extra`, copied into `rel-final/`) and a read for record words: none in the CHANGELOG's
  11.3.1 section. In the messages, recorded and not rewritten:
  - `4dab8abb7`'s body: "from the two lanes' drafts as their closing rulings correct them: the
    colour rows' figures";
  - `c42afd0e1`'s body: "Needs row 5."; `fc7daabbe`'s body: "Needs rows 1 to 4.";
  - `fbb0b72af`'s body is the fragment "The note on the dock edges", as the landing recorded.
- In the added lines, a test comment in `tests/styles/contrast-computed.test.ts` reads "The
  colour rows of 11.3.1" (the package does not carry `tests/`). In the added `src/` lines, no
  record word (lane, critic, ruling, the owner). No `.only`, `debugger` or `console` call is
  added.

Result: pass, with the messages above recorded.

## Step 4. The battery on `6d061ebb1` (13:26:11 to 14:04:18)

The scripts are 11.3.0's, copied and adapted into `rel-final/` (the 11.3.0 ones are unchanged):
`g.sh`, `seat.sh`, `x-project.sh`, `pf-renderer.mjs`, `demo-probe.mjs` (11.3.0's twelve routes;
11.3.1 adds none) and `registry-wait.sh` with their paths changed; `chain.sh` and `wk-batch.sh`
without the edge read 11.3.0 carried for its own row; `aba.sh` now against a v11.3.0 archive. New:
`x-compare.mjs`, which sets each exits report's counts beside 11.3.0's. The private-cache
wrappers (`driver/private-vite-cache/`) were copied in untracked at 13:26:11, cache
`rel-final/vite-cache-final`.

**The WebKit lock.** Both WebKit batches were queued first (13:26:15 and 13:26:21, `g.sh
--exclusive webkit --timeout 60`). Another session's dock batch held the engine's lock; the
phone batch took it at 13:28:58 and the desktop batch after it at 13:36:02. Each then went first
on the seat's slot, so the chain's verify:package and test:browser waited for them.

### 4a. release.sh's steps (`chain.sh`, 13:26:25 to 13:47:02)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- seat.sh npm run demo:dist:build` | rc 0 (13:26:25 to 13:26:31) |
| prepublishOnly, 1 | `guarded --timeout 20 -- seat.sh npm run typecheck` | rc 0, no error (13:26:31 to 13:26:51) |
| prepublishOnly, 2 | `guarded --timeout 20 -- seat.sh npm run build` | rc 0 (13:26:51 to 13:27:02); generation `1f734caa7c26…`, the landing's |
| prepublishOnly, 3 | `guarded --timeout 45 -- seat.sh npx vitest run --maxWorkers=2` | rc 0: 388 files, 3,336 passed, 5 expected fail (3,341) (13:27:02 to 13:29:01) |
| verify:package | `guarded --timeout 15 -- seat.sh npm run verify:package` | rc 0, terminal CLEAN at 11.3.1 (ran 13:35:43 to 13:36:03, after the WebKit phone batch): 212 claims, 480 declarations, 157 CSS files; roster 295 = 295; ratchet 3,351,839 equal to the pack's unpacked bytes, no increase; pack 1,204,693 B, sha256 `04721fbd70f8…` |
| test:browser | `guarded --timeout 30 -- seat.sh npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 14 files, 271 passed (ran 13:43:10 to 13:46:57, after the WebKit desktop batch) |

Each count equals the landing's round-2 reading of `6d061ebb1` (`land-1131/LANDING.md`, "Round
2"): 388 files, 3,336 and 5; 14 files, 271 of 271; CLEAN with 212 claims, 480 declarations, 157
CSS files, the roster 295 of 295, the tarball's sha256 `04721fbd…` (1,204,693 B) and the ratchet
equal at 3,351,839. The roster is 11.3.0's: `.published-roster` is not in the diff, and 11.3.0's
seat read 295 of 295. After the steps the tree held only the two untracked wrappers.

### 4b. The pixel floors on the GPU lane (13:47:02 to 13:48:13)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on the private cache; the GPU read is the one named need for that channel.
`guarded --timeout 20` each; the wrapper was removed after the third.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.0 to 239.4 over the default and ten presets (floor 8); Blob coverage 0.179 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 to 1.0 on every preset, Blob 0.000; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 13:48:08 to 13:48:13, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)".

### 4c. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 13:48:13 to 13:49:03, rc 0)

`vite preview` of the `dist-demo/` built in 4a at `6d061ebb1`, Playwright's default headless shell
with ANGLE Metal, one browser, a context per route, all closed in `finally`. Twelve routes at 1440
by 900: every route 200 with its title and lede, no console error, no page error, no console
warning; 17 canvases read, every one drawing (luminance spread 7.3 to 56.1, 21 to 126 colour
bins). The preview server stopped with the probe.

### 4d. gate:exits, all 16 parts (13:28:58 to 14:04:02)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts`,
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium: one `guarded --timeout 60` call per part;
WebKit (build 2287, by the gate's own config): one `guarded --exclusive webkit` call per project
(`wk-batch.sh`), queued first. Run past any failure; there was none.

| project | part 1 | part 2 | part 3 | part 4 | times |
| --- | --- | --- | --- | --- | --- |
| webkit-phone | 25 passed, 16 skipped | 33, 11 | 27, 17 | 16, 2 | 13:28:58 to 13:35:42 |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 13:36:02 to 13:43:09 |
| chromium-phone | 38, 3 | 33, 11 | 41, 3 | 17, 1 | 13:49:03 to 13:57:14 |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 13:57:20 to 14:04:02 |

All 16 parts rc 0. Each report (`x-<project>-<part>.json`) equals 11.3.0's
(`glass-1130/rel-final/x-*.json`) on expected and skipped, with 0 unexpected, 0 flaky and no
retry (`x-compare.mjs`). No log holds a crash or a closed page. The exits specs are unchanged
since `v11.3.0`. The one-minute load was 5.0 to 12.0 over the parts.

### 4e. A-B-A and WebKit 2311

No cell failed, so no A-B-A ran and no v11.3.0 archive was made; `aba.sh` stands ready in
`rel-final/`. No cell of the battery runs build 2311 (the exits gate drives 2287; test:browser
and the floors run Chromium), and no page ended on a nested colour mix, so no cell needed a
second read in 2370 or 2388.

Result of step 4: pass, no regression.

## Step 5. Publish

- **The branch.** `git -C /Users/mkbabb/Programming/.glass-release-1131 push origin
  HEAD:release/11.3.1`, 14:04:31 to 14:04:33: `[new branch]` at `6d061ebb1`. No key was asked
  for, so `ssh-add` was not needed. **ci.yml run 49879767197** on `6d061ebb1` (push),
  19:04:36Z to 19:07:31Z: success (npm ci, typecheck, demo:dist:build, build, test); no rerun.
- **The tag.** The two wrappers removed at 14:07:43 (`.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts`); the tree clean; `package.json` 11.3.1; `dist/index.d.ts`
  present; HEAD = origin's `release/11.3.1` = `6d061ebb1`; no `v11.3.1` on either side; no
  process of the tree running. At 14:07:48,
  `git -C /Users/mkbabb/Programming/.glass-release-1131 tag -a v11.3.1 -m "glass-ui v11.3.1"`:
  tag object `2065e7717134e08e30fa7073dac7bfadf6879baa`, commit
  `6d061ebb141723865cdfe9feaaed4b6f291b2cb9`. `git push origin v11.3.1`, 14:07:48 to 14:07:50;
  `ls-remote` shows both.
- **release.yml run 49880472050** on `v11.3.1`, 19:07:52Z to 19:11:29Z: success on every step
  (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC npm,
  dist-tag, publish). The dist-tag step: "publishing 11.3.1 as latest (registry latest:
  11.3.0)", as `node scripts/dist-tag.mjs 11.3.1 11.3.0` gives here (`latest`). Publish: `npm
  publish --ignore-scripts --access public --provenance --tag "latest"`; 954 files; "Signed
  provenance statement with source and build information from GitHub Actions"; transparency log
  https://search.sigstore.dev/?logIndex=4440756672; "+ @mkbabb/glass-ui@11.3.1" at 19:11:26Z.
- **The registry** (`registry-wait.sh 11.3.1`, under `guarded --light --timeout 40`, 14:11:57 to
  14:17:52; the document's time for 11.3.1 is 2026-12-16T19:17:36.398Z):
  - integrity `sha512-7kDgfV/nq0obhpXSApTNg+uGnQNh0TZ8zGWtgHIz858F/qpEIPqMxxrqhWf5H/aLiluwUcP6K4koBuvPbklHfg==`;
  - shasum `2d5b0a9167bf192c326f19119b72e746ee036f14`;
  - dist-tags: `latest` 11.3.1, `next` 11.2.0-rc.5, `release-10` 10.1.6 (none changed by hand;
    read again at 14:20);
  - attestations (`rel-final/attestations.json`): npm publish v0.1 and SLSA provenance v1, the
    subject `pkg:npm/%40mkbabb/glass-ui@11.3.1` with the integrity's digest, built by
    `.github/workflows/release.yml@refs/tags/v11.3.1`.
- **The tarball** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.3.1.tgz` answered
  200 at 14:17:48. Downloaded (`rel-final/registry-tgz/glass-ui-11.3.1.tgz`): sha1 and sha512
  equal the document's shasum and integrity; 954 files, 3,351,839 B unpacked (the ratchet's
  figure), 1,205,018 B tarball (the local pack read 1,204,693 B; the two packs compress
  differently, as 11.3.0's did); its `package.json` reads 11.3.1.
- **The bytes, as the pack reads them** (`land-1122/tools/bytes.py` and a stylesheet sum on the
  published 11.3.0 and 11.3.1 packages, unpacked; `step7-bytes-published.txt`): 3,350,697 B to
  3,351,839 B unpacked (+1,142 B, 954 files each); every stylesheet 559,060 to 560,168 B raw
  (+1,108) and 209,149 to 209,315 B gzipped (+166); every script 1,129,732 to 1,129,766 B raw
  (+34, the DataTable chunk, renamed `data-table-UgVCQimi.js`) and 400,719 to 400,731 B gzipped
  (+12); the dock's script and its imports unchanged. The changed files are the ratchet
  commit's list: the Button's sheet +551, `segmented.css` +187, `surface-axis.css` +143,
  `command.css` +111, `components.css` +97, the DataTable chunk +34, `data-table.css`,
  `color-radius.css` and `light-dark.css` +7 each, `control.css` −2.
- **deploy-demo.yml run 49881243888** (workflow_run after the release; it used the workflow
  file on origin's master, `468f382cf`).
  - Attempt 1, 19:11:33Z to 19:16:52Z: its release-line step read `latest` 11.3.0 on all 20
    tries (19:11:43Z to 19:16:33Z) and ended "npm never showed 11.3.1 as latest (latest:
    11.3.0): nothing was deployed". The dist-tags endpoint first read 11.3.1 at 14:17:40 and
    the package document (what `npm view` reads) at 14:17:48.
  - Attempt 2, `gh run rerun 49881243888` at 14:17:53, 19:17:58Z to 19:19:57Z: success. "npm
    latest = 11.3.1: deploying v11.3.1" at 19:18:20Z; it built `6d061ebb1` (`TAG: v11.3.1`),
    deployed to Cloudflare Pages (https://16259f5b.glass-8m7.pages.dev), and read back "lineage
    PASS: a Production deployment references 6d061eb." and "served-build PASS:
    https://glass.babb.dev/ serves the built asset set (61 in the index, 439 in dist-demo/assets),
    the 3 icon files and a deep link, with the built headers, an immutable hit, the icons at their
    root names, a 404 no-store miss the edge did not cache and a 404 no-store root miss".
  - Nothing was deployed from this Mac.

Result: pass. 11.3.1 is on npm as `latest` with provenance.

## Step 6. Merge (14:20:43 to 14:20:44)

In the main checkout (`master` at `873eb199b`, no operation in progress, nothing staged): its
three modified paths (the `SITES.md` files under `design/phone-register`, `design/ports-1112` and
`design/repin-leave`) and its untracked files overlap none of the 19 paths release/11.3.1 changes
from the merge base `f4f316d1d`, and master changed no path outside `docs/` since it
(`merge-*.txt`). `git -C /Users/mkbabb/Programming/glass-ui merge --no-ff release/11.3.1 -m "Merge
release/11.3.1 (v11.3.1) into master"`, rc 0, no conflict. Merge commit
`0c96d3b98a1237eb2684d156a6dd81459eac4af5` (parents `873eb199b` and `6d061ebb1`); outside `docs/`,
master now equals release/11.3.1. The three modified SITES files stay modified. **master is not
pushed**: 615 commits ahead of `origin/master` (`468f382cf`).

Result: pass.

## The letters (main checkout, not committed)

`land-1131/SITES.md`, read again after 11.3.1 reached `latest` (its last write 13:24:10, before
this seat began): no line says 11.3.1 is coming or due. Its only "coming" words are the wedding
site's "Coming" and "Not coming" labels. Its letters say what 11.3.1 brings in the present tense,
and the lines that name 11.3.1 say what a site sees "once you take", "when you take", "when you
move to" or "until you move to" it. It holds no byte figure. With nothing to change and "change nothing else", the
file is left as it was; the published bytes are in step 5 above. No letter was sent.
`register-lint.pattern` finds nothing in this record or in the seat's scripts.

## Left and deleted

- Deleted at 14:21, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final` (10.7 MB, the private Vite cache of the exits parts and the
  floors), `rel-final/registry-tgz/x1131` (5.8 MB, the published 11.3.1 tarball unpacked for the
  bytes read; the `.tgz` is kept) and `rel-final/registry-tgz/x1130` (5.8 MB, the published 11.3.0
  tarball unpacked for the same read; its `.tgz` stays in `glass-1130/rel-final/`).
- Removed from the release worktree: `tests-visual/.rel-pf.config.ts` after the floors (13:48),
  and the two wrappers before the tag (14:07:43).
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1131`, on
  `release/11.3.1` at `6d061ebb1`, clean; its ignored `dist/` and `dist-demo/` (built at
  `6d061ebb1` in 4a), `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's
  build and run outputs, and `node_modules` is the link to the main checkout's. The branch
  `release/11.3.1` stays, local and on origin. The local precepts clone was not touched.
- Kept in `~/.dev-logs/glass-1131/rel-final/` (5.4 MB): `steps.log`, the step 1 and 3 dumps and
  patterns, every chain and part log and JSON report, the floor reports, the renderer and demo
  probe readings, the CI, release and deploy watch logs and run logs (both deploy attempts), the
  registry document and tarball, the attestations, the bytes read, the merge lists, and the
  scripts.
- No server, browser or script of this seat is running (checked at 14:21:08; `seat.lock` gone,
  no guard run marker names the seat). The pushes were the branch and the tag; master was not
  pushed.
