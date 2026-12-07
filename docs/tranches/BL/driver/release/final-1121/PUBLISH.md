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
