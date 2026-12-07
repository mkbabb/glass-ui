# 11.2.0: the release record

The release seat, 2026-12-06, from 22:52:20 to 23:57 (times are this Mac's, EST, from `date`;
GitHub's are UTC, five hours on). Model: claude-opus-5-5, asserted at the start. This is the
seat's first attempt; there was no earlier `PUBLISH.md`. Logs, scripts and readings:
`~/.dev-logs/glass-1120/rel-final/` (`steps.log` holds each step's line as it ran). Every
build, test, probe and browser run went through `~/.claude/guard/guarded` with an explicit
`--timeout`; none was refused or stopped, and the kernel zone read 162,278 raw elements at the
start and 163,706 at the end.

## Step 1. Check (22:52:41)

- `/Users/mkbabb/Programming/.glass-release-1120` on `release/11.2.0` at `24cb192d1`
  (= `v11.2.0-rc.5^{commit}`), status clean.
- `git ls-remote origin`: `refs/heads/release/11.2.0` at `24cb192d1`; tags up to
  `v11.2.0-rc.5`, no `v11.2.0`. No local `v11.2.0`.
- `npm view @mkbabb/glass-ui dist-tags`: `latest` 11.1.4, `next` 11.2.0-rc.5, `release-10`
  10.1.6.
- sha256, first 16, against RECORD.md's table: `floor.patch` 98eff4d5f879538e,
  `version.patch` 6870ee02de7e36c4, `specs.patch` 5011621a8ead1fc7, `docs.patch`
  060b08829cfa7737, `ratchet.patch` e3ac7c60dd6d79b5, `precepts-p5.patch` e65ff66c56b960ae.
  All match.

Result: pass.

## Step 2. Land (22:53:01 to 22:53:27)

- `git -C /Users/mkbabb/Programming/.glass-release-1120 am floor.patch version.patch
  specs.patch docs.patch ratchet.patch` (this folder's), 22:53:01 to 22:53:02, rc 0:
  `a61d52bcb` (the touch caption floor), `dc0ea61fe` (11.2.0, version and CHANGELOG),
  `a8fac8d6e` (the spec waits, the frame sampler, the plate), `12946ea5a` (DESIGN.md, PagerDots
  README), `336dc0630` (ratchet 3233902 to 3233910). Tree clean after.
- RECORD.md's precepts block, as written (`rel-final/precepts.sh`), 22:53:24 to 22:53:27, rc 0.
  Every check held; precepts `576ef9d` committed on `main`; on release/11.2.0 the gitlink
  commit `8c931641b` (`chore(precepts): P5 names the table's fold (D7)`); in the main checkout
  the master commit `f88eb16b4` (`docs/precepts` alone, parent `8cb879e60`); last,
  `git -C docs/precepts push origin main`: `2daa6ac..576ef9d`. origin's `main`, the release
  head's gitlink and master's gitlink all read `576ef9d74f674f5018f4ca7b48607cc43fc97498`.
  `core.hooksPath` is `.githooks`, which does not exist, so no hook ran.

Result: pass.

## Step 3. Private paths (22:53:35)

`git log -p origin/release/11.2.0..HEAD` on the six commits (`rel-final/step3-show.txt`, 1,139
lines), read whole: the gitlink, the ratchet, DESIGN.md and the PagerDots README, the four spec
files, the CHANGELOG and the two version fields, and the floor's two token files and two tests.
`grep -E 'O41|O62|daraksha-[^ ]*\.png'`: no hit. `daraksha`, `/Users/`, `.dev-logs`: no hit.

Result: pass.

## Step 4. The battery on `8c931641b`

### 4a. Before the browsers (`chain-a.sh`, 22:54:12 to 22:59:21)

| step | command | result |
| --- | --- | --- |
| demo:dist:build | `guarded --timeout 20 -- npm run demo:dist:build` | rc 0 (22:54:12 to 22:54:20) |
| prepublishOnly, 1 | `guarded --timeout 20 -- npm run typecheck` | rc 0, no error |
| prepublishOnly, 2 | `guarded --timeout 20 -- npm run build` | rc 0 |
| prepublishOnly, 3 | `guarded --timeout 45 -- npx vitest run --maxWorkers=2` | rc 0: 345 files, 3,010 passed, 5 expected fail (3,015) (22:55:20 to 22:57:50) |
| verify:package | `guarded --timeout 15 -- npm run verify:package` | rc 0, CLEAN; ratchet 3,233,910 equal (`ratchet.patch`'s figure); roster 292 = 292; pack 1,171,039 B |
| test:browser | `guarded --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2` | rc 0: 3 files, 42 passed |

The unit count is the record's candidate reading (3,009 passed, 1 skipped) with its one skip
run: `consumer-paths-exist`'s sibling check skips in an archive and runs in this worktree. The
roster does not move, as in the record.

### 4b. The pixel floors on the GPU lane (`chain-b.sh`, 22:59:44 to 23:01:08)

Chrome for Testing (channel `chromium`, new headless) with the project's flags
(`--headless=new --use-gl=angle --use-angle=metal --enable-unsafe-webgpu
--ignore-gpu-blocklist`), through the untracked `tests-visual/.rel-pf.config.ts` over
`.rel-vite.config.ts` on a private cache; the GPU read is the one named need for it.
`guarded --timeout 20` each.

| floor | result |
| --- | --- |
| green | 3 passed; verifier GREEN. Aurora mean channel 102.2 to 240.0 over the default and ten presets (floor 8); Blob coverage 0.178 (floor 0.1, ceiling 0.7) |
| planted (`PI_PLANT=all`) | aurora 0.0 on every preset, Blob 0.000; 2 failed, 1 passed; verifier: "2 floors RED-ed on the planted defect, each on its own assertion; the floors bite" |
| flood (`PI_PLANT=blob-flood`, `-g 'blob keeps'`) | Blob 1.000, past the 0.7 ceiling; 1 failed; verifier: "1 floors RED-ed ... the floors bite" |

Renderer (`pf-renderer.mjs`, `guarded --timeout 5`, 23:42:54 to 23:43:24, rc 0): Chrome for
Testing 149.0.7827.55, "ANGLE (Apple, ANGLE Metal Renderer: Apple M5 Max, Unspecified
Version)".

### 4c. gate:exits, all 16 parts (`chain-b.sh`, 23:01:08 to 23:42:37)

`release-11-1-1/gate.sh`'s four parts by four projects, one Playwright process each,
`--workers=1`, through `tests-visual/.rel-exits.config.ts` over `.rel-vite.config.ts` (the
templates in `driver/private-vite-cache/`, cache `rel-final/vite-cache-final`),
`GLASS_UI_DEMO_OWN=1` on a free port per part. Chromium `guarded --timeout 60`; WebKit
`guarded --exclusive webkit --timeout 60`. Run past any failure; none came.

| project | part 1 | part 2 | part 3 | part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 38 passed, 3 skipped | 33, 11 | 41, 3 | 17, 1 |
| chromium-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 |
| webkit-phone | 25, 16 | 33, 11 | 27, 17 | 16, 2 |
| webkit-desktop | 29, 12 | 43, 1 | 44, 0 | 18, 0 |

Every part rc 0; each report's `stats`: 498 expected, 90 skipped, 0 unexpected, 0 flaky, no
retry. Each part's counts equal rc.5's (`rc5/RECORD.md` 3c). The exits specs
(`release-11-1-1*.spec.ts`) have no change between `v11.2.0-rc.5` and this head.

### 4d. A-B-A: none due

No cell failed, so no cell was A-B-A'd and no archive of `v11.2.0-rc.5` was made. The script
was written for it (`rel-final/aba.sh`: rc.5, candidate, rc.5, `EXTRA=n` more candidate runs,
each tree on its own private cache) and not run.

### 4e. The built demo (`demo-probe.mjs`, `guarded --timeout 10`, 23:43:24 to 23:44:11, rc 0)

`vite preview` of the `dist-demo/` built in 4a at `8c931641b` (port 64565), Playwright's
default headless shell with ANGLE Metal, one browser, a context per route, all closed in
`finally`. The eleven routes rc.5 read, at 1440 by 900: every route 200 with its title and
lede, no console error, no page error, no console warning; 15 canvases, every one drawing
(luminance spread 7.3 to 25.6, 9 to 124 colour bins). The preview server stopped with the
probe, and its port was free after.

Result of step 4: pass, with no regression.

## Step 5. Publish

- **The branch.** `git -C /Users/mkbabb/Programming/.glass-release-1120 push origin
  HEAD:release/11.2.0`, 23:44:25 to 23:44:28: `24cb192d1..8c931641b`. **ci.yml run
  47751383471** on `8c931641b` (push), 04:44:31Z to 04:47:16Z: success (npm ci, typecheck,
  demo:dist:build, build, test).
- **The tag.** The three wrappers removed (`.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts`, `tests-visual/.rel-pf.config.ts`); the tree clean;
  `package.json` 11.2.0; `dist/index.d.ts` present; HEAD = origin's `release/11.2.0` =
  `8c931641b`; no `v11.2.0` on either side; no process of the tree running. At 23:47:43,
  `git -C /Users/mkbabb/Programming/.glass-release-1120 tag -a v11.2.0 -m "glass-ui v11.2.0"`:
  tag object `560a98be18075a09b3d7b9cebe00486e25a3274c`, commit
  `8c931641b0098ad654a4b094968f5968977a7ef9`. `git push origin v11.2.0` at 23:47:44;
  `ls-remote` shows both.
- **release.yml run 47751750698** on `v11.2.0`, 04:47:46Z to 04:51:04Z: success on every step
  (tag matches version, typecheck, build, verify packed package, demo dist build, test, OIDC
  npm, dist-tag, publish). The dist-tag step: "publishing 11.2.0 as latest (registry latest:
  11.1.4)", as `node scripts/dist-tag.mjs 11.2.0 11.1.4` gives here. Publish: `npm publish
  --ignore-scripts --access public --provenance --tag "latest"`; 927 files; "Signed provenance
  statement with source and build information from GitHub Actions"; transparency log
  https://search.sigstore.dev/?logIndex=4285610746; "+ @mkbabb/glass-ui@11.2.0" at 04:51:02Z.
- **The registry** (`registry-wait.sh 11.2.0`; the document's time for 11.2.0 is
  2026-12-07T04:53:40.142Z):
  - integrity `sha512-WFzm4OXuU15dQSkP0kwXaEIjB/KJxdTZJndtOfa9QSUXGDuqRwV2Uv0YsbwGeCUyECwRVC3S92MFlRzT21thJg==`;
  - shasum `515cbc77cf0e97e808d801096f202b65bebd2295`;
  - dist-tags: `latest` 11.2.0, `next` 11.2.0-rc.5, `release-10` 10.1.6 (none changed by hand;
    `next` still names rc.5);
  - attestations: npm publish v0.1 and SLSA provenance v1 (`rel-final/attestations.json`).
- **The tarball URL** `https://registry.npmjs.org/@mkbabb/glass-ui/-/glass-ui-11.2.0.tgz`
  answered 200 at 23:54:05. Downloaded (`rel-final/registry-tgz/`): sha1 and sha512 equal the
  document's shasum and integrity; 927 entries, 3,233,910 B unpacked (the ratchet's figure),
  1,170,703 B tarball; its `package.json` reads 11.2.0. release.yml packs its own build, so the
  tarball's bytes differ from the local pack's 1,171,039 B.
- **deploy-demo.yml run 47752120254** (workflow_run after the release), 04:51:07Z to
  04:54:50Z: success. It checked out and built `8c931641b` (`TAG: v11.2.0`), passed its release
  line step (a plain vX.Y.Z on npm `latest`), deployed to Cloudflare Pages, and read back
  "lineage PASS: a Production deployment references 8c93164" and "served-build PASS:
  https://glass.babb.dev/ serves the built asset set". Nothing was deployed from this Mac.

Result: pass. 11.2.0 is on npm as `latest` with provenance.

## Step 6. Merge (23:55:54 to 23:55:55)

In the main checkout (`master` at `f88eb16b4`, no operation in progress, nothing staged; its
three modified record files and its untracked files overlap none of the 345 paths
release/11.2.0 changes from the merge base `82d8691c8`):
`git -C /Users/mkbabb/Programming/glass-ui merge --no-ff release/11.2.0 -m "Merge
release/11.2.0 (v11.2.0) into master"`, rc 0, no conflict. Merge commit `a3e3a91ea`
(parents `f88eb16b4` and `8c931641b`); `docs/precepts` at `576ef9d`; outside `docs/`, master
now equals release/11.2.0. The three modified record files stay modified. **master is not
pushed**: it holds unpushed commits with private paths, held for the owner.

Result: pass.

## The letters and the record (main checkout, not committed)

`LETTERS.md` and `RECORD.md` take round 2's four should-fix notes:
1. The atlas letter's `build/critical-css.mjs` question is answered from atlas `b5fbdd4`:
   `git grep critical-css` finds the file and two comments, nothing imports it, and atlas's
   `build` (`vite build -c vite.lib.config.mts`, `vue-tsc`, `scripts/build-styles.mjs`) makes
   no page. RECORD's should-fix 6 and its LETTERS section say the same.
2. The colour letter carries the two sentences that bound the ease's cost, from
   `blob-1112/SITES.md` 36 and 37: "Under reduced motion it still lands in one frame", and page
   load unchanged while the hero's colour and ramp settle by the park.
3. RECORD's "can run as one command" now says `release.sh` stops on an unclean tree and ends
   with `git tag -a "$VERSION"`, so its steps run one at a time and the tag is made by hand.
4. The /usf-integrity reading reads 2 of 10 candidate runs against 0 of 8 on rc.5 and 0 of 6
   on rc.4, closed as run-to-run spread, in the atlas letter and in RECORD's G-4 and "For the
   orchestrator".

`LETTERS.md`'s head now says 11.2.0 is published; every letter that names it already opened
"11.2.0 is out", which now stands. No letter was sent. `register-lint.pattern` finds nothing in
`LETTERS.md`, `RECORD.md` or this file.

## Left and deleted

- Deleted at 23:56:10, logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  `rel-final/vite-cache-final` (10,948 KB, the exits gate's private Vite cache).
- Removed from the release worktree before the tag: the three untracked wrappers.
- Left: the release worktree `/Users/mkbabb/Programming/.glass-release-1120`, on
  `release/11.2.0` at `8c931641b`, clean; its ignored `dist/`, `dist-demo/`,
  `tests-visual/.cache/` and `tests-visual/test-results/` hold this seat's build and run
  outputs, and `node_modules` is the link to the main checkout's.
  `/Users/mkbabb/Programming/.glass-release-1112` (`release/11.1.2` at `7d760cd54` = v11.1.4)
  is listed and left, as RECORD.md left it. No archive tree was made.
- Kept in `~/.dev-logs/glass-1120/rel-final/` (about 5 MB): every log and JSON report, the
  registry document and tarball, the attestations, the CI, release and deploy run logs, and
  the scripts (`chain-a.sh`, `chain-b.sh` with the pixel-floor wrapper inline, `precepts.sh`,
  `aba.sh`, `demo-probe.mjs`, `pf-renderer.mjs`, `registry-wait.sh`).
- No server, browser or script of this seat is running (checked at 23:56:44). The pushes were
  the branch, the tag and precepts' `main`; master was not pushed.
