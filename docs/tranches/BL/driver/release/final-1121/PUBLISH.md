# 11.2.1: the release record

The release seat, 2026-12-07, from 13:32:19 to 16:33 (times are this Mac's, EST, from `date`).
Model: claude-opus-5-5, asserted at the start. This is the seat's first attempt; this folder was
empty at 13:32:19. Logs, scripts and readings: `~/.dev-logs/glass-1121/rel-final/` (`steps.log`
holds each step's line as it ran). Every build, test, probe and browser run went through
`~/.claude/guard/guarded` with an explicit `--timeout`; none was refused or stopped. The kernel
zone read 369,648 raw elements at 13:32:00 and 498,686 at 16:32:45.

**The seat stopped at step 3.** On the head, the exits gate fails one cell in all four projects,
on every candidate run, and the same cell passes on v11.2.0 in every leg: a regression by this
seat's rule. It points to one commit, `8967ead83` (the range `ad72ae71c..8967ead83`). Nothing was
pushed, tagged, published, deployed or merged. The cell and the commit are read below, under
"The failed cell".

## Step 1. Check (13:32:38 to 13:32:46)

- `/Users/mkbabb/Programming/.glass-release-1121` on `release/11.2.1` at
  `72e05af350db81d7a1f5cfee05ecbddbcadb8954`, `git status --porcelain` empty (ignored: `dist/`,
  `dist-demo/`, the `node_modules` link to the main checkout's).
- `git ls-remote origin`: no `refs/heads/release/11.2.1`; tags up to `v11.2.0`
  (`560a98be1` on `8c931641b`), no `v11.2.1`. No local `v11.2.1`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.2.0, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- `package.json` 11.2.1; `.bundle-ratchet` 3274331. `v11.2.0` is an ancestor of the head, 127
  commits under it, every one authored by Mike Babb.

Result: pass.

## Step 2. Private paths and ids (13:33:19 to 13:34:02)

`git log -p --binary v11.2.0..HEAD` (`step2-show.txt`, 18,174 lines) and the 127 messages
(`step2-messages.txt`, 804 lines, read whole). 196 files change: 122 in `src/`, 55 in `tests/`, 10
in `demo/`, and `.bundle-ratchet`, `.github/workflows/deploy-demo.yml`, `.gitignore`,
`CHANGELOG.md`, `index.html`, `package.json`, `package-lock.json`, `scripts/check-served.mjs` and
`vite.config.ts`. One binary is added, `demo/public/icons/apple-touch-icon.png`.
- `grep -E 'O41|O62|daraksha-[^ ]*\.png'` over the diffs and messages: no hit.
- `daraksha`, `/Users/`, `.dev-logs`, `docs/tranches`: one hit, a context line of `.gitignore`
  in `fd2e0efdc` that is already on v11.2.0, not an added line.
- The register lint (`register-lint.pattern`) over the messages and CHANGELOG's 11.2.1 section:
  no hit.
- Internal ids: no pattern file was found in the landing records, so the seat grepped for the
  ids the records use (`rel-final/id-codes.pattern`, case-sensitive: O-numbers, the B/N/S/D/P/G/T
  letters with a number, W-numbers, two-letter tranche names, `inbound/`;
  `rel-final/id-words.pattern`, case-insensitive: tranche, wave, lane, critic, row and round
  numbers, the sibling sites' names, the record names). In CHANGELOG's 11.2.1 section: none. In
  the messages, one, recorded and not rewritten: `23b08e18f` (`fix(pager-dots): the active end
  dot of a bare rail is whole`) has the body "As 3c24e5b4c on inbound/atlas-fixes-on-11.1.0,
  unchanged.", which names a branch and a sibling site. The other word hits are `sites` in
  CHANGELOG prose.

Result: pass, with the one message recorded.

## Step 3. The battery on `72e05af35`

The scripts are 11.2.0's, copied and adapted into `rel-final/` (`chain-a.sh`, `chain-b.sh` with
the pixel-floor wrapper inline, `aba.sh`, `demo-probe.mjs`, `pf-renderer.mjs`,
`registry-wait.sh`); the 11.2.0 ones are unchanged.

### 3a. Before the browsers (`chain-a.sh`, 13:34:50 to 13:39:03)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- npm run demo:dist:build` | rc 0 (13:34:50 to 13:34:57) |
| prepublishOnly, 1 | `guarded --timeout 20 -- npm run typecheck` | rc 0, no error |
| prepublishOnly, 2 | `guarded --timeout 20 -- npm run build` | rc 0 |
| prepublishOnly, 3 | `guarded --timeout 45 -- npx vitest run --maxWorkers=2` | rc 0: 362 files, 3,168 passed, 5 expected fail (3,173) (13:35:28 to 13:37:40) |
| verify:package | `guarded --timeout 15 -- npm run verify:package` | rc 0, CLEAN; 197 claims, 471 declarations, 154 CSS files; ratchet 3,274,331 equal to the pack; roster 292 = 292; pack 1,180,324 B |
| test:browser | `guarded --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 6 files, 59 passed |

The unit and browser counts equal the third landing part's head reads (`land-1121-3/LANDING.md`:
362 files, 3,168 passed and 5 expected; 6 files, 59 of 59). The roster does not move. The
declarations go from 470 on v11.2.0 to 471: the Escape hook's declaration file, as part 3's record
says (its line 711). The tree was clean after.

### 3b. The pixel floors on the GPU lane (`chain-b.sh`, 13:39:16 to 13:40:28)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on a private cache; the GPU read is the one named need for it.
`guarded --timeout 20` each.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.0 to 240.3 over the default and ten presets (floor 8); Blob coverage 0.178 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 on every preset, Blob 0.000; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 15:33:46 to 15:34:11, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified
Version)".

### 3c. gate:exits, all 16 parts (`chain-b.sh`, 13:40:28 to 15:32:08)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts` (the
templates in `driver/private-vite-cache/`, cache `rel-final/vite-cache-final`),
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium `guarded --timeout 60`; WebKit
`guarded --exclusive webkit --timeout 60`, each WebKit part waiting 5 to 15 minutes for the
machine-wide WebKit slot, which another session's batch shared. Run past every failure.
`tests-visual/` has no change between v11.2.0 and the head.

| project | part 1 | part 2 | part 3 | part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 38 passed, 3 skipped | 33, 11 | 41, 3 | **16, 1, 1 failed** |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | **17, 0, 1 failed** |
| webkit-phone | 25, 16 | 33, 11 | 27, 17 | **15, 2, 1 failed** |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | **17, 0, 1 failed** |

Twelve parts rc 0, each report's counts equal to 11.2.0's (`glass-1120/rel-final/x-*.json`), no
flaky, no retry. Part 4 is rc 1 in every project, with one cell failed where 11.2.0 passed it: the
same cell in all four.

### 3d. The failed cell

`release-11-1-1-reduce.spec.ts:482`, "still · a Slider holds still under reduced motion". The
cell reads the computed `transition-duration` of the Slider's root, track, fill, the fill's
`::before` and thumb under Reduce Motion and expects each to be zero; at the desktop form it also
films a held press on the fill. On the head, in all four projects:

```
Error: the track changes on a zero clock
{"clocks":{"root":"0s","track":"0.1s","fill":"0s","plate":"0s","thumb":"0.1s"}, ...}
```

At the desktop form the rest of the cell holds: the fill's transform is `none` on every frame and
its ink runs rest, pressed, rest (three runs), in Chromium and WebKit.

Where it points. `src/components/slider/styles.css`'s reduced-motion block, on the head:

```css
    /* A ring's ink still fades: it moves nothing. */
    .slider-track,
    .slider-thumb {
        transition: outline-color var(--duration-instant) var(--ease-standard);
    }
```

The rule is in `8967ead83` (`fix(focus): every focus ring fades its ink in and out`) and in the
head; it is not in `v11.2.0` or in `8967ead83`'s parent `ad72ae71c`, and no later commit changes
the block (`f26827dc1` touches the file outside it). Under Reduce Motion the rule replaces the
track's and thumb's lists with the ring's ink alone on `--duration-instant` (0.1 s), so their
background, edge and press legs change on no clock and the ring's ink fades. That is the commit's
stated intent ("Under reduced motion a ring's ink still fades, since it moves nothing") and the
CHANGELOG's ("They still fade with reduced motion on, since a fade moves nothing"). The spec's
zero-clock read predates it, and so does the block's opening comment ("every part changes on a
zero clock"). Either the cell's clock read leaves out the ring's `outline-color` leg, or the
Slider drops the leg; both are a commit on release/11.2.1, which this seat does not make.
`release.sh` itself stops here: `gate.sh` runs under `set -e`, and the tag comes after it.

### 3e. A-B-A (`aba.sh`, `aba-summary.txt`)

An archive of v11.2.0 (`git archive v11.2.0` without `docs/`, its own git root at
`rel-final/v1120-tree`, `node_modules` linked to the main checkout's), on its own private cache
(`vite-cache-1120`), against the release worktree on `vite-cache-final`: 11.2.0, candidate,
11.2.0, then two more candidate runs (`EXTRA=2`). Each leg is one Playwright process running both
forms of one engine, `-g 'still · a Slider holds still'`, `guarded --timeout 30` (WebKit with
`--exclusive webkit`).

| engine | A1 11.2.0 | B1 candidate | A2 11.2.0 | B2 candidate | B3 candidate |
| --- | --- | --- | --- | --- | --- |
| Chromium (15:32:38 to 15:33:31) | 2 passed | 2 failed | 2 passed | 2 failed | 2 failed |
| WebKit (15:35:10 to 16:31:59) | 2 passed | 2 failed | 2 passed | 2 failed | 2 failed |

On 11.2.0 every part's clock reads 0s; on the candidate the track and thumb read 0.1s on every
run. The one-minute load was 4 to 15 over the legs. It fails on 11.2.0 in no leg and passes on the candidate
in no run, so it is a regression by the seat's rule, pointing to `8967ead83`.

### 3f. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 15:34:11 to 15:34:59, rc 0)

`vite preview` of the `dist-demo/` built in 3a at `72e05af35` (port 63538), Playwright's
default headless shell with ANGLE Metal, one browser, a context per route, all closed in
`finally`. The eleven routes 11.2.0 read, at 1440 by 900: every route 200 with its title and
lede, no console error, no page error, no console warning; 15 canvases, every one drawing
(luminance spread 7.3 to 25.6, 9 to 124 colour bins). The preview server stopped with the
probe, and its port was free after.

Result of step 3: **fail**, one regression (3d, 3e). The seat stops here.

## Steps 4 to 6: not run

- No push: `origin` has no `release/11.2.1`. No tag: no `v11.2.1` locally or on `origin`. No CI,
  release or deploy run. npm is unchanged (`latest` 11.2.0, `next` 11.2.0-rc.5, `release-10`
  10.1.6, read again at 16:32:50).
- No merge: master in the main checkout is untouched by this seat.
- The three landing parts' `SITES.md` are unchanged: 11.2.1 is not on `latest`.
- `ssh-add` was not needed.

## For the next attempt

- The head will move: whatever cures the Slider cell lands on release/11.2.1 as its own commit.
  Step 1 then reads that head; steps 2 and 3 run over it again (step 2 over `v11.2.0..HEAD`).
- The 15 other exits parts, the floors, the units, the browser units, verify:package and the demo
  probe passed on `72e05af35`; they still run again on the new head, since its tree changes.
- The scripts in `rel-final/` run as they are: `chain-a.sh`, `chain-b.sh`, then `pf-renderer.mjs`
  and `demo-probe.mjs <tree> <port> <out>`; `aba.sh <label> <project[,project]> <grep>` needs the
  v11.2.0 archive, made again in about three seconds (3e says how); `registry-wait.sh 11.2.1`
  after the publish. `dist-tag.mjs 11.2.1 11.2.0` gives `latest`.
- The ssh agent held no identity at 13:33; the push will need `ssh-add ~/.ssh/id_rsa`.

## Left and deleted

- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `rel-final/vite-cache-final`
  (11 MB, the exits gate's private Vite cache) at 16:32:37, `rel-final/vite-cache-1120` (10 MB,
  the A-B-A's cache for the archive) at 16:32:41, and `rel-final/v1120-tree` (28 MB, the
  v11.2.0 archive; its `node_modules` link was not followed) at 16:32:44. The first try, one
  `rm -rf` over a variable path, was refused by the permission check; each then went with its
  literal path.
- Removed from the release worktree at 16:32:27: the three untracked wrappers
  (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-pf.config.ts`).
  It is clean, on `release/11.2.1` at `72e05af35`.
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1121`; its ignored
  `dist/`, `dist-demo/`, `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's
  build and run outputs (`test-results/` has the last failed run's error context), and
  `node_modules` is the link to the main checkout's. `.glass-release-1120` (`release/11.2.0` at
  `8c931641b`) and `.glass-release-1112` are listed and left, as 11.2.0's record left them.
- Kept in `~/.dev-logs/glass-1121/rel-final/` (3.3 MB): `steps.log`, the step 2 dumps and
  patterns, every chain log and JSON report, the A-B-A logs and reports, the demo probe's JSON,
  and the scripts.
- No server, browser or script of this seat is running (checked at 16:32). Two `vite preview`
  servers on port 4180 belong to another session and were left. Nothing was pushed.

## The second attempt

The release seat, 2026-12-07, from 16:38:53 to 17:34 (EST, from `date`). Model: claude-opus-5-5,
asserted at the start. The brief is the orchestrator's of 16:40: the cure is one commit on
release/11.2.1, `fd26daf23` over `72e05af35`, which changes only
`tests-visual/release-11-1-1-reduce.spec.ts` (each part's clock is read leg by leg, and the
`outline-color` leg alone may keep a clock). The sections above are the first attempt's and stand
as written. Logs and scripts: `~/.dev-logs/glass-1121/rel-final/` (`steps.log` from the line
"second attempt"). Every browser run went through `~/.claude/guard/guarded` with an explicit
`--timeout`; none was refused. The kernel zone read 502,808 raw elements at 16:38:52 and 516,464
at 17:32:30.

**11.2.1 is on npm as `latest`, with provenance, and the demo is deployed from CI.** release/11.2.1
is merged into master; master is not pushed.

### Step 1. Check (16:39:14 to 16:39:16)

- `/Users/mkbabb/Programming/.glass-release-1121` on `release/11.2.1` at
  `fd26daf23f01683234d53e43a9823f10fd285706`, one parent, `72e05af35`; `git diff --name-only
  HEAD^ HEAD` is the reduce spec alone; `git status --porcelain` empty.
- `git ls-remote origin`: no `refs/heads/release/11.2.1`, no `v11.2.1` (newest `v11.2.0`). No
  local `v11.2.1`.
- npm: `latest` 11.2.0, `next` 11.2.0-rc.5, `release-10` 10.1.6.
- `package.json` 11.2.1, `.bundle-ratchet` 3274331; 128 commits over `v11.2.0`.

Result: pass.

### Step 2. Private paths and ids (16:39:31 to 16:40)

`git log -p --binary v11.2.0..HEAD` (`step2b-show.txt`, 18,462 lines) and the 128 messages
(`step2b-messages.txt`), all by Mike Babb. `fd26daf23` read whole: the spec, 18 lines in and 2 out,
and a message with no hit.
- `O41`, `O62`, `daraksha-*.png` over diffs and messages: no hit. `daraksha`, `/Users/`,
  `.dev-logs`, `docs/tranches`: the one `.gitignore` context line already on v11.2.0, not added.
- The register lint over the messages and CHANGELOG's 11.2.1 section (unchanged, byte for byte
  the first attempt's `step2-changelog-1121.md`): no hit.
- The id patterns (`id-codes.pattern`, `id-words.pattern`): the same one message as the first
  attempt, recorded and not rewritten: `23b08e18f`, "As 3c24e5b4c on
  inbound/atlas-fixes-on-11.1.0, unchanged." The other word hits are `sites` in prose.

Result: pass, with the one message recorded.

### Step 3. The battery on `fd26daf23`

`fd26daf23` changes no file in `src/`, `demo/`, `tests/`, the package or the build, so the first
attempt's reads on `72e05af35` stand for them and were not run again: demo:dist:build, typecheck,
build, vitest (362 files, 3,168 passed, 5 expected fail), verify:package (CLEAN, ratchet
3,274,331), test:browser (6 files, 59 passed), the three pixel floors, the demo probe and
gate:exits parts 1 to 3 in all four projects (3a, 3b, 3c and 3f above).

**Part 4, again** (`chain-b4.sh`, chain-b.sh's part-4 lines; `tests-visual/.rel-exits.config.ts`
over `.rel-vite.config.ts` from `driver/private-vite-cache/`, cache `rel-final/vite-cache-final2`;
`GLASS_UI_DEMO_OWN=1` on a free port; `--workers=1`; Chromium `guarded --timeout 60`, WebKit
`guarded --exclusive webkit --timeout 60`; 16:41:32 to 17:16:32). The WebKit parts waited about 13
and 18 minutes for the machine-wide WebKit lock, which other sessions' runs held.

| project | 11.2.0's part 4 | this head | rc |
| --- | --- | --- | --- |
| chromium-phone | 17 passed, 1 skipped | 17, 1 (16:41:32 to 16:42:30) | 0 |
| chromium-desktop | 18, 0 | 18, 0 (to 16:43:27) | 0 |
| webkit-phone | 16, 2 | 16, 2 (to 16:57:11) | 0 |
| webkit-desktop | 18, 0 | 18, 0 (to 17:16:32) | 0 |

Each report (`x2-*-4.json`) equals 11.2.0's (`glass-1120/rel-final/x-*-4.json`) on expected and
skipped, with 0 unexpected, 0 flaky and no retry. "still · a Slider holds still under reduced
motion" passed in all four.

**The cure still catches a moving leg** (`leg-check.mjs`, `guarded --timeout 10`, 16:41:08 to
16:41:15, rc 0). Vite served the release worktree on the private cache (port 63894); one headless
Chromium (the default shell) opened the reduce harness under Reduce Motion at 1440 by 900 and ran
the cell's read and zero test (the spec's code at `fd26daf23`, types removed). Nothing in the repo
changed; each case's style was injected into the page and removed after.

| case | the part's legs | zero test |
| --- | --- | --- |
| as served | root `color 0s`, track `outline-color 0.1s`, fill three legs at `0s`, plate `background-color 0s`, thumb `outline-color 0.1s` | true on every part |
| track | `outline-color 0.1s, background-color 0.1s` | false |
| thumb | `outline-color 0.1s, transform 0.15s` | false |
| track | `all 0.1s` | false |
| root | `opacity 0.2s` | false |
| plate | `background-color 0.1s` | false |
| fill | `outline-color 0.1s` alone | true |

A leg other than `outline-color` with a clock fails the cell; the ring's leg alone passes. The
server stopped with the probe and the port was free after.

Result of step 3: pass, with no regression.

### Step 4. Publish

- **The branch.** `ssh-add ~/.ssh/id_rsa`, then `git -C /Users/mkbabb/Programming/.glass-release-1121
  push origin HEAD:release/11.2.1`, 17:16:59 to 17:17:05: `[new branch]` at `fd26daf23`.
  **ci.yml run 47932400303** on `fd26daf23` (push), 22:17:12Z to 22:20:07Z: success (npm ci,
  typecheck, demo:dist:build, build, test).
- **The tag.** The two wrappers removed at 17:20:17 (`.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts`); the tree clean; `package.json` 11.2.1;
  `dist/index.d.ts` present; HEAD = origin's `release/11.2.1` = `fd26daf23`; no `v11.2.1` on
  either side; no process of the tree running. At 17:20:23,
  `git -C /Users/mkbabb/Programming/.glass-release-1121 tag -a v11.2.1 -m "glass-ui v11.2.1"`
  (release.sh's message, its line 67): tag object `483db65a9f8c83d37c10af67f23d52cb46f25eac`,
  commit `fd26daf23f01683234d53e43a9823f10fd285706`. `git push origin v11.2.1`, 17:20:23 to
  17:20:25; `ls-remote` shows both.
- **release.yml run 47932987382** on `v11.2.1`, 22:20:27Z to 22:24:12Z: success on every step
  (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC npm,
  dist-tag, publish). The dist-tag step: "publishing 11.2.1 as latest (registry latest:
  11.2.0)", as `node scripts/dist-tag.mjs 11.2.1 11.2.0` gives here. Publish: `npm publish
  --ignore-scripts --access public --provenance --tag "latest"`; 929 files; "Signed provenance
  statement with source and build information from GitHub Actions"; transparency log
  https://search.sigstore.dev/?logIndex=4288967399; "+ @mkbabb/glass-ui@11.2.1" at 22:24:08Z.
- **The registry** (`registry-wait.sh 11.2.1`, under `guarded --light`; the document's time for
  11.2.1 is 2026-12-07T22:29:17.721Z):
  - integrity `sha512-VzjC+E3d0akG3xbDXRE7CgrWqsU01MNMVUV3BqHccStPfIyKBahrd44YGzqoTvjKcfw5sL6Sgi2EDjfZ2gqEFw==`;
  - shasum `4ca5870f4c436a6fd291697784f41656ff0b1906`;
  - dist-tags: `latest` 11.2.1, `next` 11.2.0-rc.5, `release-10` 10.1.6 (none changed by hand);
  - attestations: npm publish v0.1 and SLSA provenance v1 (`rel-final/attestations.json`).
- **The tarball URL** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.2.1.tgz`
  answered 200 at 17:29:29. Downloaded (`rel-final/registry-tgz/`): sha1 and sha512 equal the
  document's shasum and integrity; 929 entries, 3,274,331 B unpacked (the ratchet's figure),
  1,180,562 B tarball; its `package.json` reads 11.2.1.
- **deploy-demo.yml run 47933674558** (workflow_run after the release).
  - Attempt 1, 22:24:16Z to 22:29:35Z, concluded success and deployed nothing. Its release-line
    step polled npm 20 times from 22:24:25Z to 22:29:16Z and read `latest` 11.2.0 each time,
    then warned "npm never showed 11.2.1 as latest (latest: 11.2.0): nothing was deployed.
    Re-run, or dispatch with this tag once the registry catches up." The registry document's
    time for 11.2.1 is one second after the last poll.
  - At 17:30:14, with npm `latest` reading 11.2.1, `gh run rerun 47933674558`. Attempt 2, to
    22:32:09Z: success. "npm latest = 11.2.1: deploying v11.2.1"; it checked out and built
    `fd26daf23` (`TAG: v11.2.1`), deployed to Cloudflare Pages
    (https://a5ac043a.glass-8m7.pages.dev), and read back "lineage PASS: a Production
    deployment references fd26daf." and "served-build PASS: https://glass.babb.dev/ serves the
    built asset set" (the icons at their root names, a 404 no-store root miss).
  - The run used the workflow file on origin's master (`468f382cf`), as a workflow_run run does,
    so the build step's two new checks from 11.2.1 (`_redirects`, `icons/404.html`) did not run
    as steps; the served-build read covers the icons and the root miss. They run from the next
    deploy after master is pushed. Nothing was deployed from this Mac.

Result: pass. 11.2.1 is on npm as `latest` with provenance.

### Step 5. Merge (17:32:40 to 17:32:41)

In the main checkout (`master` at `a0658f98a`, no operation in progress, nothing staged; its four
modified record files and its 2,156 untracked files overlap none of the 197 paths release/11.2.1
changes from the merge base `8c931641b`, and master changed none of those paths since):
`git -C /Users/mkbabb/Programming/glass-ui merge --no-ff release/11.2.1 -m "Merge
release/11.2.1 (v11.2.1) into master"`, rc 0, no conflict. Merge commit `d53270d89` (parents
`a0658f98a` and `fd26daf23`); outside `docs/`, master now equals release/11.2.1; `docs/precepts`
at `576ef9d`. The four modified record files stay modified. **master is not pushed**: 456 commits
ahead of `origin/master`, held for the owner.

Result: pass.

### The letters (main checkout, not committed)

In the three landing parts' `SITES.md`, the opening sentence said the letters go once 11.2.1 is
published on `latest`, and not before. Each now says 11.2.1 is published on `latest`
(2026-12-07), so they can go: `land-1121/SITES.md` line 3, `land-1121-2/SITES.md` lines 3 and 4,
`land-1121-3/SITES.md` lines 3 and 4 (the "and not before" clause on line 4 goes with it).
Nothing else in them changed; part three's line 213, a letter's "once 11.2.1 and the paper rule
are in" about a site's own move, stays. No letter was sent. `register-lint.pattern` finds nothing
in the three files or in this section.

### Left and deleted

- Deleted at 17:33:17, logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final2` (11 MB, this attempt's private Vite cache).
- Removed from the release worktree before the tag: the two untracked wrappers. The pixel-floor
  wrapper was not made this time.
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1121`, on
  `release/11.2.1` at `fd26daf23`, clean; its ignored `dist/` and `dist-demo/` (built at
  `72e05af35` in the first attempt, same inputs), `tests-visual/.cache/` and
  `tests-visual/test-results/` hold the seats' build and run outputs, and `node_modules` is the
  link to the main checkout's. `.glass-release-1120` (`release/11.2.0` at `8c931641b`) and
  `.glass-release-1112` (`release/11.1.2` at `7d760cd54`) are listed and left. No archive tree
  was made.
- Kept in `~/.dev-logs/glass-1121/rel-final/` (7.5 MB): both attempts' logs, reports and
  scripts; this attempt's `chain-b4.sh`, `leg-check.mjs` and `leg-check.json`, the `x2-*-4.json`
  reports, the step 2 dumps (`step2b-*`), the CI, release and deploy watch logs and run logs, the
  registry document and tarball, and the attestations.
- No server, browser or script of this seat is running (checked at 17:33:21; port 63894 free).
  The node listeners on 4180, 4191, 4192, 5591 and 5592 belong to other sessions. The pushes were
  the branch and the tag; master was not pushed.
