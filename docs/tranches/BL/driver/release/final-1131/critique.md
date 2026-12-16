# 11.3.1: the critique

## The publish check

An independent checker (claude-opus-5-5, asserted at the start), 2026-12-16 from 14:22 to 14:28
by `date`. Read-only: git log, show, ls-remote, ls-tree and cat-file, `gh run view`, `npm view`,
and curl of the public registry. No build, test or browser ran. Each claim in `PUBLISH.md` was
read against the world.

Verdict: **clean**. Nothing blocks.

### What was read, and what it showed

- **The tag.** `ls-remote origin`: `refs/tags/v11.3.1` is `2065e7717134…`, peeling to
  `6d061ebb141723865cdfe9feaaed4b6f291b2cb9`. The tag object is annotated, "glass-ui v11.3.1",
  tagger time 14:07:48 EST, as recorded. The main checkout's local `v11.3.1` is the same object.
- **The commits.** `v11.3.0..v11.3.1` is 15 commits on `v11.3.0` (`f4f316d1d`), all by Mike
  Babb, from `16f78c837` to `6d061ebb1`. The tag names `6d061ebb1` itself: the seat added no
  commit, which agrees with step 2 (the CHANGELOG reads `## 11.3.1 — 2026-12-16`, today). 19
  files change, 335 insertions and 45 deletions, as recorded; `.published-roster` is not among
  them.
- **The branch.** `refs/heads/release/11.3.1` on origin is `6d061ebb1`, equal to the tag's
  commit and to the worktree's HEAD. Against the seat's step 1 listing
  (`step1-ls-remote.txt`, 298 lines), origin now differs by exactly three lines: the branch, the
  tag and its peel. The seat pushed nothing else.
- **Precepts.** `docs/precepts` names `af883ee548a789abc9256ea0ed90b6a7fc795f66` at `v11.3.1`
  and at `v11.3.0`. Precepts' origin `refs/heads/main` is `af883ee548a7…` itself ("Depth and
  parallax, spent once where they mean something").
- **Private paths in the pushed commits.** `git log -p --binary v11.3.0..v11.3.1` (1,064 lines):
  no `O41`, `O62` or `daraksha`; in the added lines, no `/Users/`, `.dev-logs`, `docs/tranches`
  or e-mail address; no binary patch. Internal words in messages, read with this checker's own
  pattern (T-n, G-CH-n, RU-n, R70-n, ORCH, MEASURE, W-x.n, O-n, tranche, lane, ruling, critic,
  wave, row n, landing, owner): exactly the ones the record lists, namely `4dab8abb7`'s "the two
  lanes' drafts as their closing rulings", `c42afd0e1`'s "Needs row 5." and `fc7daabbe`'s
  "Needs rows 1 to 4.". `fbb0b72af`'s body is the fragment "The note on the dock edges". The
  other hits are the design verb "seat" in `3a208c319`, which is not an id.
- **ci.yml run 49879767197.** push on `release/11.3.1`, head `6d061ebb1`, attempt 1, success on
  every step (npm ci, typecheck, demo:dist:build, build, test), 19:04:36Z to 19:07:31Z.
- **release.yml run 49880472050.** push on `v11.3.1`, head `6d061ebb1`, attempt 1, success on
  every step, among them the tag-version check, verify packed package, the OIDC step, the
  dist-tag choice and publish. Its log: "publishing 11.3.1 as latest (registry latest:
  11.3.0)"; `npm publish --ignore-scripts --access public --provenance --tag "latest"`; shasum
  `2d5b0a91…`; total files 954; "Signed provenance statement with source and build information
  from GitHub Actions"; transparency log index 4440756672; "+ @mkbabb/glass-ui@11.3.1" at
  19:11:26Z.
- **npm.** `dist-tags`: `latest` 11.3.1, `next` 11.2.0-rc.5, `release-10` 10.1.6. 11.3.1's
  `dist.integrity` `sha512-7kDgfV/nq0obh…4koBuvPbklHfg==` and `dist.shasum`
  `2d5b0a9167bf192c326f19119b72e746ee036f14`, both as recorded; fileCount 954, unpackedSize
  3,351,839, `gitHead` `6d061ebb1`; the registry's time for 11.3.1 is 2026-12-16T19:17:36.398Z.
- **Attestations** (`/-/npm/v1/attestations/@mkbabb%2fglass-ui@11.3.1`, 200): npm publish v0.1
  and SLSA provenance v1, both on subject `pkg:npm/%40mkbabb/glass-ui@11.3.1` with sha512
  `ee40e07d…6e49477e`, which is the integrity above decoded. The provenance names workflow
  `.github/workflows/release.yml` at `refs/tags/v11.3.1`, the resolved dependency
  `git+https://github.com/mkbabb/glass-ui@refs/tags/v11.3.1` at gitCommit `6d061ebb1…`, and the
  invocation `actions/runs/49880472050/attempts/1`.
- **The tarball** (downloaded from the registry into this checker's scratch, read without
  extracting): 1,205,018 B, as recorded; sha1 and sha512 equal the shasum and integrity; 954
  files, 3,351,839 B unpacked; `package/package.json` reads 11.3.1; `dist/index.d.ts` present;
  the DataTable chunk is `dist/data-table-UgVCQimi.js`. Two reads against the battery's pack:
  - Its 954 files equal, byte for byte by sha256, the files of the release worktree (`dist/`,
    built by the seat at `6d061ebb1` in 4a, 13:26, and the tracked `package.json`, `README.md`,
    `LICENSE`, `MIGRATION.md`), with no file on one side only.
  - File by file and size for size it equals the landing critic's round-2 dry pack
    (`land-1131/critic-r2/logs/lib.pack.json`: 954 files, 3,351,839 B, 1,204,693 B packed).
  The battery's `verify:package` log reads CLEAN at 11.3.1, 212 claims, 480 declarations, 157
  CSS files, roster 295 of 295, pack 1,204,693 B, sha256 `04721fbd70f8…`. `.bundle-ratchet`
  reads 3351839.
- **The CHANGELOG's 11.3.1 section.** The package's `files` is `dist` and `MIGRATION.md`, so the
  tarball holds no CHANGELOG; the section was read at the tag: line 3 `## 11.3.1 — 2026-12-16`,
  91 lines to `## 11.3.0`, equal to the seat's `step3-changelog-1131.md`. No private path, no
  hit on the four id patterns in `rel-final/`, none on `register-lint.pattern`, and none on this
  checker's own id pattern (the only hit is the verb "seats" in the Dialog entry).
- **deploy-demo.yml run 49881243888.** workflow_run, head `468f382cf` (origin's master, whose
  workflow file it ran).
  - Attempt 1, 19:11:36Z to 19:16:52Z, checked out `6d061ebb1` with `TAG: v11.3.1`; its release
    line read `latest` 11.3.0 on all 20 tries, ended "npm never showed 11.3.1 as latest (latest:
    11.3.0): nothing was deployed", and every step after it was skipped.
  - Attempt 2, 19:18:01Z to 19:19:56Z, success: "npm latest = 11.3.1: deploying v11.3.1" at
    19:18:20Z; deployed to `16259f5b.glass-8m7.pages.dev`; "lineage PASS: a Production
    deployment references 6d061eb."; "served-build PASS: https://glass.babb.dev/ serves the
    built asset set (61 in the index, 439 in dist-demo/assets) …" on its third try. One rerun,
    as the brief allows.
- **master.** `0c96d3b98` "Merge release/11.3.1 (v11.3.1) into master", 14:20:44, parents
  `873eb199b` and `6d061ebb1`; master is still at it. `git diff release/11.3.1 master -- src
  package.json CHANGELOG.md tests` is empty, and so is the diff outside `docs/`; the merge
  changes nothing under `docs/` (the gitlink stays `af883ee`). Origin's master is `468f382cf`;
  `0c96d3b98` is not reachable from it. master is 615 ahead and not pushed. The main checkout's
  three modified `SITES.md` files under `design/` stay modified and unstaged.
- **The release worktree.** On `release/11.3.1` at `6d061ebb1`; `git status --porcelain` is
  empty; `find -maxdepth 3 -name '.rel-*'` finds nothing; the ignored entries are only
  `node_modules` (the link to the main checkout's), `dist/`, `dist-demo/`, `tests-visual/.cache/`
  and `tests-visual/test-results/`.
- **The battery's records** (`~/.dev-logs/glass-1131/rel-final/`), read against step 4: vitest
  388 files, 3,336 passed and 5 expected fail; test:browser 14 files, 271 of 271; the floors
  GREEN (3 passed), planted "2 floors RED-ed … the floors bite", flood "1 floors RED-ed … the
  floors bite"; the renderer Chrome for Testing 149.0.7827.55, ANGLE Metal on the Apple M5 Max.
  The demo probe: 12 routes, each 200, no console or page error (the probe files page errors
  with them) and no warning, 17 canvases, all drawing. The 16 exits reports (`x-*.json`) equal
  11.3.0's (`glass-1130/rel-final/x-*.json`) in expected and skipped on every part, each with 0
  unexpected and 0 flaky. The exits gate's WebKit projects take `webkit-2287.config.ts`'s
  executable path, so no exits cell ran build 2311, as the record says.
- **Deletions.** `DELETED.tsv` holds the three 14:21 lines (`vite-cache-final`,
  `registry-tgz/x1131`, `registry-tgz/x1130`); the three paths are gone, and
  `registry-tgz/glass-ui-11.3.1.tgz` (1,205,018 B) stays, as does 11.3.0's in `glass-1130`.
- **No process of the seat.** No process has its working directory in the release worktree or
  in `glass-1131`, and no command line names either; no guard run marker names them;
  `seat.lock` is gone. Every listening port at 14:25 belongs to another tree (the dock wi8
  harness on 5591 and 5601, a `.u-build/o95-c-look-sci` server on 5397, the R and editor
  servers, the signed-in Chrome on 9223 and 9224).
- **SITES.md.** `land-1131/SITES.md` is committed (`873eb199b`), unmodified, last written at
  13:24:10, before the seat began. No line says 11.3.1 is coming or due: its two "coming" words
  are the wedding site's "Coming" and "Not coming" labels, and its 11.3.1 lines read "once you
  take", "when you take" and "until you move to". It holds no byte figure. Leaving it as it was
  holds under "change nothing else".
- **The register lint** finds nothing in `PUBLISH.md` or in the seat's ten scripts.

### Notes, none blocking

- The task asks for the CHANGELOG 11.3.1 section from the tarball; the package does not ship
  `CHANGELOG.md`, so the section was read at the tag, which the tarball was packed from.
- The battery's own pack went to a temporary folder that `verify:package` removed, so the
  file-by-file read was made against the seat's built `dist/` in the worktree and the landing
  critic's round-2 dry pack; both agree with the published tarball, and the battery log's bytes
  (1,204,693 packed, 3,351,839 unpacked) agree with that dry pack.
- `step5-ls-remote-before.txt` is empty (written 14:04:30, a second before the branch push). It
  reads as a filtered `ls-remote` that found neither ref, which is the expected "before".
  The record's pre-tag check (origin's branch at `6d061ebb1`, no `v11.3.1`) has no file of its
  own; the world now agrees with it.
- The record's run times are the runs' created and updated times; the jobs ran 2 to 3 seconds
  inside them. Nothing turns on it.
