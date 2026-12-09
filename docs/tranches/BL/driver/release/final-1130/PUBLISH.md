# 11.3.0: the release record

The release seat, 2026-12-09, from 01:09:41 to 02:23 (times are this Mac's, EST, from `date`;
GitHub's times are UTC, marked Z). Model: claude-opus-5-5, asserted at the start. This is the
seat's first attempt: this folder and `~/.dev-logs/glass-1130/rel-final/` were empty at 01:09:41.
Logs, scripts and readings are in `~/.dev-logs/glass-1130/rel-final/` (`steps.log` holds each
step's line as it ran). Every build, test, probe and browser run went through
`~/.claude/guard/guarded` with an explicit `--timeout` (through `g.sh`, below) and through the
seat's own slot (`seat.sh`), so no two of the seat's heavy runs overlapped. The kernel zone read
541,363 raw elements at 01:10:03 and 542,833 at 02:21:36; no run was refused for it.

**11.3.0 is on npm as `latest`, with provenance, and the demo is deployed from CI.** Precepts'
`af883ee` is on its origin/main. release/11.3.0 is merged into master; master is not pushed.

## Step 1. Check (01:10:15 to 01:10:26)

- `/Users/mkbabb/Programming/.glass-release-1130` on `release/11.3.0` at
  `14698ffe72644637afc2b11f4769bdff26553bf8`, `git status --porcelain` empty; a sparse checkout
  without `docs/tranches` (`sparse-patterns.txt`, the five files the gates read).
- `git ls-remote origin` (`step1-ls-remote.txt`): no `refs/heads/release/11.3.0`; tags up to
  `v11.2.2` (`ce8a5004a` on `3dcbcec54`), no `v11.3.0`. No local `v11.3.0`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.2.2, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- `package.json` 11.3.0; CHANGELOG's line 3 `## 11.3.0 — 2026-12-08`; `.bundle-ratchet` 3350697.
  `v11.2.2` is an ancestor of the head, 54 commits under it.
- Precepts (`/Users/mkbabb/Programming/glass-ui/docs/precepts`): on `main` at `af883ee54`, status
  clean, one commit ahead of its origin/main `576ef9d` (`ls-remote` read `576ef9d` too). The
  release branch's `docs/precepts` gitlink names `af883ee548a789abc9256ea0ed90b6a7fc795f66`.

Result: pass.

## Step 2. The commits before the battery (01:10:45 to 01:13:01)

Each new and on top; no commit on the branch was amended, rebased or dropped.

- **(a) The edge-colour row.** The patch's sha256 read
  `3f879a4d7990d4464bba8a70156d9d2df79b1d1c9d3bf40d194546ccca4f7d9e`, as recorded, and
  `git apply --check` passed. `git -C /Users/mkbabb/Programming/.glass-release-1130 am --3way
  .../design/edge493-1130/rows/01-test-dock-static-edge-witness.patch`, rc 0:
  `ca49dbfc8eb5952c21cb7a455336c31eaa2cdd09` `test(dock): the edge witness reads a static dock's
  edge as 11.2.0 made it` (author Mike Babb; `tests-visual/release-11-0-2.spec.ts`, +88 −74).
  Then its CHANGELOG entry, cut from the lane's LANDING (`edge-entry.md`) and placed first under
  11.3.0's `### Documentation` by the lane's `tools/changelog.py` (copied as `edge-changelog.py`):
  `7276c27a1de17435b5d3bf645e9bae7e684c8e6c` `docs(changelog): a static dock's edge takes
  --glass-border-dock, as 11.2.0 made it` (`CHANGELOG.md` +12, the figure the lane gave).
- **(b) The three wording notes**, one commit:
  `eea111a6f82f1279d0df28182c35e6905611c7d8` `docs(constellation): a count equal to the pinned
  index pins no node, and on 11.2.2 the same pinNode moved the drift's anchor and rest`
  (`CHANGELOG.md`, the Constellation `README.md`, `useConstellation.ts`; `step2b-diff.patch`):
  - the CHANGELOG's "On 11.2.2" sentence adds "and `pinNode` to the node already pinned moved
    the drift's anchor to where the pin stood and started its rest over" (v11.2.2's `pinNode`
    set `nextAt` to −1, so the next frame re-anchored the drift and timed a new rest);
  - "falls below the pinned index" reads "falls to or below the pinned index" in the CHANGELOG
    and the README's paragraph, and the README's `pinnedIndex` row says "a `pinned` at or past
    `count` ... leaves the index at or past `nodes.length`";
  - the comment "The node already pinned, named again, is not a new pin: its leg runs on." moves
    from `repin` to `pinNode` and to the `pinned` watch's test.

  The CHANGELOG bullet's tail and the README paragraph were re-wrapped at their own widths (89
  and 95); `git diff --word-diff` shows only the words above. The library build strips comments
  (`dist/constellation.js` holds only region markers), so `dist/` and the ratchet do not move;
  no test reads these sentences.
- **(c) The date.** `date` gave 2026-12-09. One commit changing line 3 alone:
  `f4f316d1db4e0b4baffd3e8ef777ea01f92a5c31` `docs(changelog): 11.3.0 is dated the day it
  publishes` (1 insertion, 1 deletion).

Result: pass. The head is `f4f316d1d`, 58 commits over `v11.2.2`, all authored by Mike Babb.

## Step 3. Private paths and ids (01:13:08 to 01:16:17)

`git log -p --binary v11.2.2..HEAD` (`step3-show.txt`, 15,588 lines; added lines in
`step3-added.txt`), the 58 messages (`step3-messages.txt`, 360 lines, read whole), and
CHANGELOG's 11.3.0 section (`step3-changelog-1130.md`, 272 lines). 159 files change (9,246
insertions, 591 deletions): 88 in `src/`, 50 in `tests/`, 9 in `demo/`, 2 in `tests-visual/`, 2 in
`scripts/`, the `docs/precepts` gitlink, and `.bundle-ratchet`, `.published-roster`,
`CHANGELOG.md`, `DESIGN.md`, `MIGRATION.md`, `package.json`, `package-lock.json`. No binary.
- `grep -E 'O41|O62|daraksha-[^ ]*\.png'` over the diffs and messages: no hit. `daraksha`,
  `/Users/`, `.dev-logs`, `docs/tranches`, an e-mail address: no hit in the added lines or the
  messages.
- The register lint over the messages and the 11.3.0 section: no hit.
- Internal ids: 11.2.2's two patterns (`id-codes.pattern`, `id-words.pattern`), the seven
  families `tests/docs/consumer-prose.test.ts` holds (`id-test-families.pattern`) and a pattern for
  lane ids (`id-extra.pattern`). In the CHANGELOG's 11.3.0 section: none. In the messages,
  recorded and not rewritten:
  - commits 16 to 18, the known three, carry lane ids in their subjects, cut at the first line:
    `ab0cb4d2a` "Sweep 5 (minor): the search engine's floor, word starts", `f64de76dd` "G-CH-1
    (minor): Command filters and ranks its rows with the", `557fce23a` "G-CH-2 (minor):
    CommandList's rows glide to their new rank,";
  - `c6b8e6b40`'s body: "from the two lanes' drafts as their close rulings correct them";
  - `ebe05c3ef`'s body: "As the marks and depth lane measured it" and "the two lanes' rows".
- In the added `src/` lines, no record word (lane, critic, ruling, the owner). No `.only`,
  `debugger` or `console.log` is added; the five added `console.warn`/`console.error` calls are
  the development warnings behind `process.env.NODE_ENV`.

Result: pass, with the messages above recorded.

## Step 4. The battery on `f4f316d1d` (01:16:18 to 02:10:07)

The scripts are 11.2.2's, copied and adapted into `rel-final/` (the 11.2.2 and 11.2.1 ones are
unchanged): `chain.sh`, `x-project.sh`, `seat.sh`, `aba.sh` (now against a v11.2.2 archive),
`pf-renderer.mjs`, `demo-probe.mjs` (11.2.2's eleven routes and `/compositions/depth`, which 11.3.0
adds) and `registry-wait.sh`. New: `g.sh`, which runs a guarded call and, if the guard refuses it
(rc 75) while `~/.claude/guard/DISK-LOW` is up, waits for the flag to clear and runs the same call
again (a refusal with no disk flag would stop the seat); `wk-batch.sh`, one WebKit project's four
exits parts in one engine lock; and `edge.sh`, the restated edge test the lane's LANDING asks the
release to read. The private-cache wrappers (`driver/private-vite-cache/`) were copied in
untracked at 01:16:18, with `tests-visual/.rel-edge.config.ts` (release-11-0-2.config.ts with its
dev server on `.rel-vite.config.ts`), cache `rel-final/vite-cache-final`.

**The disk flag.** `DISK-LOW` had been up since 00:54:58 (31 GB free; 55 GB at 01:15). The two
WebKit batches (queued 01:16:20 and 01:16:25 as `g.sh --exclusive webkit`) and the chain's first
step (01:16:31) were refused for it, as `disk-waits.log` shows; each waited and ran again when the
flag cleared at 01:30:00 (61 GB). No other run was refused.

### 4a. release.sh's steps (`chain.sh`, 01:30:01 to 01:51:26)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- seat.sh npm run demo:dist:build` | rc 0 (01:30:01 to 01:30:07, after the disk wait) |
| prepublishOnly, 1 | `guarded --timeout 20 -- seat.sh npm run typecheck` | rc 0, no error (01:30:07 to 01:30:27) |
| prepublishOnly, 2 | `guarded --timeout 20 -- seat.sh npm run build` | rc 0 (it waited for the seat behind both WebKit batches; ran 01:44:41 to 01:44:48) |
| prepublishOnly, 3 | `guarded --timeout 45 -- seat.sh npx vitest run --maxWorkers=2` | rc 0: 388 files, 3,329 passed, 5 expected fail (3,334) (01:44:52 to 01:47:05) |
| verify:package | `guarded --timeout 15 -- seat.sh npm run verify:package` | rc 0, terminal CLEAN (01:47:10 to 01:47:29): 212 claims, 480 declarations, 157 CSS files; roster 295 = 295; ratchet 3,350,697 equal to the pack's unpacked bytes, no increase; pack 1,204,480 B |
| test:browser | `guarded --timeout 30 -- seat.sh npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 14 files, 271 passed (01:47:34 to 01:51:26) |

Each count equals the landing's reading of `14698ffe7` (`land-1130/LANDING.md`, "Reading the
head"): 388 files, 3,329 and 5; 14 files, 271 of 271 in Chromium; CLEAN with 212 claims, 480
declarations, 157 CSS files, the roster 295 of 295 and the ratchet equal at 3,350,697. The roster
295 is the landing's "292 → 295 entries" (`mark-underline`, `mark-highlight`, `mark-clear`). The
four commits of step 2 change no packed byte. After the steps the tree held only the three
untracked wrappers.

### 4b. The pixel floors on the GPU lane (01:51:26 to 01:53:29)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on the private cache; the GPU read is the one named need for that channel.
`guarded --timeout 20` each; the wrapper was removed after the third.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.0 to 239.3 over the default and ten presets (floor 8); Blob coverage 0.178 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 to 1.0 on every preset, Blob 0.000; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 01:52:38 to 01:53:29, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified Version)".

### 4c. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 01:53:29 to 01:54:22, rc 0)

`vite preview` of the `dist-demo/` built in 4a at `f4f316d1d`, Playwright's default headless shell
with ANGLE Metal, one browser, a context per route, all closed in `finally`. Twelve routes at 1440
by 900 (11.2.2's eleven and `/compositions/depth`): every route 200 with its title and lede, no
console error, no page error, no console warning; 17 canvases read, every one drawing (luminance
spread 7.3 to 56.1, 24 to 124 colour bins). The preview server stopped with the probe.

### 4d. gate:exits, all 16 parts (01:30:26 to 02:09:41)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts`,
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium: one `guarded --timeout 60` call per part;
WebKit: one `guarded --exclusive webkit` call per project (`wk-batch.sh`), queued first. Run past
any failure; there was none.

| project | part 1 | part 2 | part 3 | part 4 | times |
| --- | --- | --- | --- | --- | --- |
| webkit-phone | 25 passed, 16 skipped | 33, 11 | 27, 17 | 16, 2 | 01:30:26 to 01:37:20 |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 01:37:24 to 01:44:29 |
| chromium-phone | 38, 3 | 33, 11 | 41, 3 | 17, 1 | 01:54:33 to 02:02:46 |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 | 02:02:50 to 02:09:41 |

All 16 parts rc 0. Each report (`x-<project>-<part>.json`) equals 11.2.2's
(`glass-1122/rel-final/x-*.json`) on expected and skipped, with 0 unexpected, 0 flaky and no
retry. The exits specs are unchanged since `v11.2.2`. The one-minute load was 6.5 to 13.0 over the
parts.

### 4e. The restated edge test (the row of step 2a)

`edge.sh`: `release-11-0-2.spec.ts -g "glass-border-floating colours the folded edge"` through
`.rel-edge.config.ts`, a free port, `--workers=1`. `webkit` (build 2287) and `webkit-2311` at the
end of the WebKit desktop batch (01:44:29 to 01:44:39): 2 passed each. `chromium-headless-new`
(`guarded --timeout 15`, 01:54:22 to 01:54:32): 2 passed. Light and dark in each, as the lane read
it on `fb3bb470c`.

### 4f. A-B-A

No cell failed, so no A-B-A ran and no v11.2.2 archive was made. `aba.sh` stands ready in
`rel-final/`.

Result of step 4: pass, no regression.

## Step 5. Publish

- **Precepts.** `git -C /Users/mkbabb/Programming/glass-ui/docs/precepts push origin main`,
  02:10:12 to 02:10:14: `576ef9d..af883ee main -> main`. `rev-parse origin/main` and `ls-remote`
  read `af883ee548a789abc9256ea0ed90b6a7fc795f66`.
- **The branch.** `git -C /Users/mkbabb/Programming/.glass-release-1130 push origin
  HEAD:release/11.3.0`, 02:10:19 to 02:10:23: `[new branch]` at `f4f316d1d`. The ssh agent held
  a key, so `ssh-add` was not needed. **ci.yml run 48249750019** on `f4f316d1d` (push),
  07:10:30Z to 07:13:11Z: success (npm ci, typecheck, demo:dist:build, build, test); no rerun.
- **The tag.** The three wrappers removed at 02:13:39 (`.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-edge.config.ts`); the tree clean;
  `package.json` 11.3.0; `dist/index.d.ts` present; HEAD = origin's `release/11.3.0` =
  `f4f316d1d`; no `v11.3.0` on either side; no process of the tree running. At 02:13:45,
  `git -C /Users/mkbabb/Programming/.glass-release-1130 tag -a v11.3.0 -m "glass-ui v11.3.0"`:
  tag object `831c5228ce2f82c624cd70662ebbd239f91cb76a`, commit
  `f4f316d1db4e0b4baffd3e8ef777ea01f92a5c31`. `git push origin v11.3.0`, 02:13:45 to 02:13:46;
  `ls-remote` shows both.
- **release.yml run 48250223116** on `v11.3.0`, 07:13:51Z to 07:17:24Z: success on every step
  (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC npm,
  dist-tag, publish). The dist-tag step: "publishing 11.3.0 as latest (registry latest:
  11.2.2)", as `node scripts/dist-tag.mjs 11.3.0 11.2.2` gives here (`latest`). Publish: `npm
  publish --ignore-scripts --access public --provenance --tag "latest"`; 954 files; "Signed
  provenance statement with source and build information from GitHub Actions"; transparency log
  https://search.sigstore.dev/?logIndex=4305163672; "+ @mkbabb/glass-ui@11.3.0" at 07:17:21Z.
- **The registry** (`registry-wait.sh 11.3.0`, under `guarded --light --timeout 40`, 02:17:58 to
  02:19:50; the document's time for 11.3.0 is 2026-12-09T07:19:28.125Z):
  - integrity `sha512-YkHKKlCuOznXXD77ZdctBAEu382OBDNvRSm8O5u5tIDXWiUNNDg5ABOe3KIeZ5Nco5DTqeO0nIGB0c0aSNeI0A==`;
  - shasum `31121cb0124fe0a8ea19f82a1f92adb2f482f280`;
  - dist-tags: `latest` 11.3.0, `next` 11.2.0-rc.5, `release-10` 10.1.6 (none changed by hand;
    read again at 02:21:07);
  - attestations: npm publish v0.1 and SLSA provenance v1 (`rel-final/attestations.json`).
- **The tarball** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.3.0.tgz` answered
  200 at 02:19:45. Downloaded (`rel-final/registry-tgz/glass-ui-11.3.0.tgz`): sha1 and sha512
  equal the document's shasum and integrity; 954 files, 3,350,697 B unpacked (the ratchet's
  figure), 1,204,838 B tarball (the local pack read 1,204,480 B; the two packs compress
  differently, as 11.2.2's did); its `package.json` reads 11.3.0.
- **The bytes, as the pack reads them** (`land-1122/tools/bytes.py` on the published 11.2.2 and
  11.3.0 packages, unpacked; `step7-bytes-published.txt`): 3,284,202 B to 3,350,697 B unpacked
  (+66,495 B, 929 to 954 files); every script 1,092,465 to 1,129,732 B raw (+37,267) and 385,879
  to 400,719 B gzipped (+14,840); `dist/dock.js` −1,992 B raw (−662 gzipped), and with its imports
  (the new `match.js` among them) +2,138 B raw, +948 B gzipped. The unpacked figure is the
  landing's ratchet (commit 30's +65,181 B and the four rebinds after it, −17, +1,316, +23, −34,
  +26).
- **deploy-demo.yml run 48250751124** (workflow_run after the release), attempt 1, 07:17:31Z to
  07:20:51Z: success. Its release-line step read `latest` 11.2.2 on tries 1 to 9 (07:17:36Z to
  07:19:38Z), then "npm latest = 11.3.0: deploying v11.3.0" at 07:19:53Z; it built `f4f316d1d`
  (`TAG: v11.3.0`), deployed to Cloudflare Pages (https://640760eb.glass-8m7.pages.dev), and read
  back "lineage PASS: a Production deployment references f4f316d." and "served-build PASS:
  https://glass.babb.dev/ serves the built asset set (61 in the index, 439 in dist-demo/assets),
  the 3 icon files and a deep link, with the built headers, an immutable hit, the icons at their
  root names, a 404 no-store miss the edge did not cache and a 404 no-store root miss". No rerun
  was needed. The run used the workflow file on origin's master (`468f382cf`), as a workflow_run
  run does. Nothing was deployed from this Mac.
- **The local precepts clone.** `git -C /Users/mkbabb/Programming/precepts pull --ff-only`,
  02:21:32 to 02:21:33: `76bf0fbb7` to `af883ee54` (9 files, a fast-forward). Its three untracked
  files under `instructions/` are untouched; no incoming path names them.

Result: pass. 11.3.0 is on npm as `latest` with provenance.

## Step 6. Merge (02:21:57 to 02:21:58)

In the main checkout (`master` at `a8df6fafe`, no operation in progress, nothing staged): of its
four modified paths, the three record files (`SITES.md` under `design/`), and its untracked files,
overlap none of the 159 paths release/11.3.0 changes from the merge base `3dcbcec54`, and master
changed no path outside `docs/` since it. The fourth, which both sides name, is the
`docs/precepts` gitlink: master's index named `576ef9d`
while the submodule's checkout stood at `af883ee`, the commit the release's gitlink names.
`git -C /Users/mkbabb/Programming/glass-ui merge --no-ff release/11.3.0 -m "Merge release/11.3.0
(v11.3.0) into master"`, rc 0, no conflict. Merge commit
`3afd38c5b1024795494e418130437f9b0d15754c` (parents `a8df6fafe` and `f4f316d1d`); outside
`docs/`, master now equals release/11.3.0, and its gitlink names `af883ee`, so `docs/precepts` no
longer shows as modified. The three modified SITES files stay modified. **master is not
pushed**: 565 commits ahead of `origin/master` (`468f382cf`), held for the owner.

Result: pass.

## The letters (main checkout, not committed)

`land-1130/SITES.md`, read again after 11.3.0 reached `latest` (its last write 00:26): no line
says 11.3.0 is coming or due. Its letters say what 11.3.0 brings in the present tense, and its
opening paragraph says it was written at release/11.3.0's head. It holds no byte figure. The
only near hits ("sooner") are the two Metric sentences, about a later change. With nothing to
change and "change nothing else", the file is left as it was; the published bytes are in step 5
above. No letter was sent. `register-lint.pattern` finds nothing in this record.

## Left and deleted

- Deleted at 02:22, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final` (10.7 MB, the private Vite cache of the exits parts, the floors and
  the edge reads), `rel-final/registry-tgz/x1130` (5.8 MB, the published 11.3.0 tarball unpacked
  for the bytes read; the `.tgz` is kept) and `rel-final/registry-tgz/x1122` (5.6 MB, the
  published 11.2.2 tarball unpacked for the same read; its `.tgz` stays in
  `glass-1122/rel-final/`).
- Removed from the release worktree: `tests-visual/.rel-pf.config.ts` after the floors (01:52),
  and the three wrappers before the tag (02:13:39).
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1130`, on
  `release/11.3.0` at `f4f316d1d`, clean; its ignored `dist/` and `dist-demo/` (built at
  `f4f316d1d` in 4a), `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's
  build and run outputs, and `node_modules` is the link to the main checkout's. The branch
  `release/11.3.0` stays, local and on origin.
- Kept in `~/.dev-logs/glass-1130/rel-final/` (6.6 MB): `steps.log`, `disk-waits.log`, the
  step 2 messages and diff, the step 3 dumps and patterns, every chain and part log and JSON
  report, the floor reports, the renderer and demo probe readings, the CI, release and deploy
  watch logs and run logs, the registry document and tarball, the attestations, the bytes read,
  the merge lists, and the scripts.
- No server, browser or script of this seat is running (checked at 02:22:19; `seat.lock` gone).
  The pushes were precepts' main, the branch and the tag; master was not pushed.
