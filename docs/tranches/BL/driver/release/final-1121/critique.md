# 11.2.1: the release critique

## The publish check

An independent checker, claude-opus-5-5 (asserted at the start), 2026-12-07 from 16:33 to
16:37 EST (times from `date`). It ran no build, test or browser. It read git, `gh run list`,
`npm view`, the public registry, the seat's logs in `~/.dev-logs/glass-1121/rel-final/` and
`PUBLISH.md`.

**Verdict: the record holds.** 11.2.1 is not published. The stop at step 3 follows the brief.
Nothing is half-done: there is no branch on origin, no tag, no publish, no deploy and no merge.

### Nothing went out

- `git ls-remote origin` (16:34): no `refs/heads/release/11.2.1` and no `v11.2.1` tag. The
  newest tag is `v11.2.0` (`560a98be1` on `8c931641b`). There is no local `v11.2.1` tag either.
- npm (`npm view` and the registry document): `latest` 11.2.0, `next` 11.2.0-rc.5,
  `release-10` 10.1.6. 11.2.1 is not in `versions`. The document was last modified at
  2026-12-07T04:53:40Z, the 11.2.0 publish.
- `gh run list`: the newest runs are 11.2.0's ci, release and deploy-demo, from 04:44Z to
  04:51Z. No run names release/11.2.1 or 72e05af35.
- Master in the main checkout is at `49ba1d579`, the orchestrator's 13:32 commit. Its reflog has
  no entry after it. `72e05af35` is not an ancestor of master, there is no `MERGE_HEAD`, and
  master is 326 commits ahead of `origin/master` (`468f382cf`), unpushed as held.
- The three landing parts' `SITES.md` are clean in git (mtimes 01:23, 08:56 and 13:30), and
  each still says the letters go "once 11.2.1 is published on `latest`". That is right while
  11.2.1 is not on `latest`.

### The release worktree

`/Users/mkbabb/Programming/.glass-release-1121` is on `release/11.2.1` at
`72e05af350db81d7a1f5cfee05ecbddbcadb8954` with no upstream, and `git status --porcelain` is
empty. The three wrappers (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`,
`tests-visual/.rel-pf.config.ts`) are gone. The ignored entries are `dist/`, `dist-demo/`,
`node_modules`, `tests-visual/.cache/` and `tests-visual/test-results/`, as the record says.
`package.json` reads 11.2.1 and `.bundle-ratchet` reads 3274331 at HEAD. `dist/index.d.ts`
exists.

### The stop

Each part of the stop was read again:

- **The cell.** `tests-visual/release-11-1-1-reduce.spec.ts:482` reads the computed
  `transition-duration` of the Slider's root, track, fill, the fill's `::before` and thumb,
  and expects each to be zero (line 536). `git diff v11.2.0 HEAD -- tests-visual/` is empty,
  so the spec is the one 11.2.0 passed.
- **The cause.** The reduced-motion rule
  `.slider-track, .slider-thumb { transition: outline-color var(--duration-instant) ... }` is
  in `8967ead83` and in HEAD. It is not in `v11.2.0` or in the parent `ad72ae71c`. The only
  later commit to touch `src/components/slider/styles.css` is `f26827dc1`, and that change is
  outside the block. `--duration-instant` is `0.1s` (`src/styles/tokens/scheme-motion.css:83`),
  which matches the failing read: track 0.1s, thumb 0.1s, the other parts 0s.
- **The intent.** The commit body says "Under reduced motion a ring's ink still fades, since
  it moves nothing", and CHANGELOG 11.2.1 says the same at its line 293 ("They still fade with
  reduced motion on").
- **The exits gate.** All 16 JSON reports are on disk. Compared with 11.2.0's
  (`glass-1120/rel-final/x-*.json`), the 12 green parts match on expected and skipped, with no
  flaky. Each part 4 has one fewer expected and one unexpected, in all four projects. The
  webkit-phone part 4 log shows the error with the clocks above.
- **The A-B-A.** `aba.sh` runs A in `rel-final/v1120-tree` and B in the release worktree, each
  on its own cache, and the reports' `rootDir` confirm it. In both engines, the A legs passed
  2 and 2 with every clock 0s. The candidate legs failed 2, 2 and 2 with track and thumb at
  0.1s. The load was 4 to 15. The brief's rule ("fails on 11.2.0 too, or on one of three
  candidate runs") does not clear it, so it is a regression by the rule, and the range
  `ad72ae71c..8967ead83` is correct.
- **What `release.sh` does.** It runs `gate:exits` (line 60) under `set -euo pipefail`, before
  `git tag` (line 67). It would stop here too.
- **The landing parts.** None of the three LANDING.md files names `gate:exits` or the reduce
  spec, so no landing record explains the cell. The roster clause in the brief covers only
  verify:package.

The seat did not choose the cure, and that is correct. A cure is a commit on release/11.2.1,
and the orchestrator decides it. For the decision: narrowing the spec's clock read so it leaves
out the ring's `outline-color` leg keeps the commit and the CHANGELOG line true. Dropping the
Slider's rule also needs a change to that CHANGELOG line, since the Slider's rings would then
cut under Reduce Motion.

### The other steps' claims

- **Step 2.** 127 commits over `v11.2.0`, all by Mike Babb. I grepped the added lines of
  `git log -p --binary v11.2.0..HEAD` for `O41`, `O62`, `daraksha-*.png`, `/Users/mkbabb`,
  `.dev-logs` and `docs/tranches`, and found nothing. The one binary added is
  `demo/public/icons/apple-touch-icon.png`. Across the messages, the only private or internal
  hit is `23b08e18f`'s "As 3c24e5b4c on inbound/atlas-fixes-on-11.1.0, unchanged.", as
  recorded. The landing critics passed that message as having no ids. There is no shared
  id-pattern file in the landing records (their `msg/` folders hold message drafts), so the
  seat's own patterns, kept in `rel-final/`, stand in for it.
- **Step 3a.** `a-summary.txt` shows every step rc 0 and the tree clean after. The counts match
  the record.
- **Step 3b.** The verifier logs say GREEN, the planted run gives "2 floors RED-ed", and the
  flood run gives "1 floors RED-ed". The renderer was Chrome for Testing 149.0.7827.55 on ANGLE
  Metal.
- **Step 3f.** `demo-probe.json` covers 11 routes, all 200, with 0 console errors and 0 warnings
  over the tree at the release worktree. All 15 canvases draw (sd 7.3 to 25.6, 9 to 124
  colours).
- **Deletions.** `DELETED.tsv` has the three lines at 16:32:37, 16:32:41 and 16:32:44, and the
  three paths are gone.
- **Servers.** No process names the release worktree or `glass-1121`, and port 63538 is free.
  The six node listeners belong to other work by their working directories and commands. They
  are the wi8 worktree's preview on 5591 (`.claude/worktrees/bl/dock/wi8/.m10-tip`, started
  about 16:32), two `pages-serve` processes on 9696 and 9697 (cwd in sci-report, started about
  13:50 and 14:18), and the wedding servers on 4180, 4191 and 4192 (started about 07:00).

### Notes, not blocking

- The record's "two `vite preview` servers on port 4180" is one server: an `npm exec` wrapper
  (98934) and its node child (98959), from another session.
- The next attempt needs part 4 of the exits gate green in all four projects on the cured head,
  besides the full battery.
- The release worktree, `.glass-release-1120` and `.glass-release-1112` are left, as recorded.

## The second publish check

An independent checker, claude-opus-5-5 (asserted at the start), 2026-12-07 from 17:34:46 to
17:38 EST (times from `date`). It ran no build, test or browser. It read git and `git
ls-remote`, `gh run view`, the public registry (the document, the attestations and the
tarball, fetched into the session scratchpad), the seat's logs in
`~/.dev-logs/glass-1121/rel-final/` and the second attempt's section of `PUBLISH.md`.

**Verdict: the record holds.** 11.2.1 is on npm as `latest`, with provenance, built from the
tag's commit. The demo is deployed from CI, master holds the merge and is not pushed, and the
seat left nothing running.

### The commit, the branch and the tag

- The release worktree is on `release/11.2.1` at `fd26daf23f01683234d53e43a9823f10fd285706`.
  Its one parent is `72e05af35`, and `git diff --name-only 72e05af35 fd26daf23` is
  `tests-visual/release-11-1-1-reduce.spec.ts` alone (18 lines in, 2 out). `package.json` reads
  11.2.1 and `.bundle-ratchet` reads 3274331 at the commit. 128 commits over `v11.2.0`, each by
  Mike Babb as author and committer.
- `git ls-remote origin`: `refs/heads/release/11.2.1` is `fd26daf23`. `refs/tags/v11.2.1` is
  the tag object `483db65a9f8c83d37c10af67f23d52cb46f25eac`, which peels to `fd26daf23`. The
  local tag is the same object, annotated, tagger time 17:20:23 EST, message "glass-ui v11.2.1",
  the form `release.sh` line 67 writes and `v11.2.0` carries. `origin/master` is still
  `468f382cf`. The push logs show one new branch and one new tag.

### The runs

- **ci.yml 47932400303** (push, `release/11.2.1`, `fd26daf23`), 22:17:12Z to 22:20:07Z:
  success. Its steps are npm ci, typecheck, demo:dist:build, build and test.
- **release.yml 47932987382** (push, `v11.2.1`, `fd26daf23`), 22:20:27Z to 22:24:12Z: success
  on all 13 steps, the tag check, the packed-package check, OIDC, the dist-tag choice and the
  publish among them. The log reads "publishing 11.2.1 as latest (registry latest: 11.2.0)",
  `npm publish --ignore-scripts --access public --provenance --tag "latest"`, 929 files, shasum
  `4ca5870f4c436a6fd291697784f41656ff0b1906`, "Signed provenance statement with source and build
  information from GitHub Actions", sigstore logIndex 4288967399, and "+ @mkbabb/glass-ui@11.2.1"
  at 22:24:08Z.
- **deploy-demo.yml 47933674558** (workflow_run, origin's master workflow file at `468f382cf`).
  Attempt 1 concluded success with every build and deploy step skipped. Its 20th poll at
  22:29:16Z still read `latest` 11.2.0, and the run ended on the warning "npm never showed 11.2.1
  as latest ... Re-run". Attempt 2 (22:30:20Z to 22:32:08Z) ran every step to success. It checked
  out `fd26daf23` with `TAG: v11.2.1`, logged "npm latest = 11.2.1: deploying v11.2.1" and
  deployed `https://a5ac043a.glass-8m7.pages.dev`. It also logged "lineage PASS: a Production
  deployment references fd26daf." and "served-build PASS: https://glass.babb.dev/ serves the
  built asset set". The served-build read passed on its second try: the first had 64 asset files
  not yet served. `https://glass.babb.dev/` answered 200 at 17:37. The rerun is the one the
  workflow's own warning asks for, and nothing was deployed from this Mac.

### The registry and the tarball

- dist-tags: `latest` 11.2.1, `next` 11.2.0-rc.5, `release-10` 10.1.6. The time for 11.2.1 is
  2026-12-07T22:29:17.721Z.
- The version 11.2.1 has `gitHead` `fd26daf23f01683234d53e43a9823f10fd285706`, integrity
  `sha512-VzjC+E3d0akG3xbDXRE7CgrWqsU01MNMVUV3BqHccStPfIyKBahrd44YGzqoTvjKcfw5sL6Sgi2EDjfZ2gqEFw==`,
  shasum `4ca5870f4c436a6fd291697784f41656ff0b1906`, fileCount 929, unpackedSize 3,274,331 and
  two signatures.
- Attestations: npm publish v0.1 and SLSA provenance v1. Both subjects carry the sha512
  `5738c2f8...0a8417`, which is the integrity decoded. The provenance names workflow
  `.github/workflows/release.yml` at `refs/tags/v11.2.1`, the resolved dependency
  `git+https://github.com/mkbabb/glass-ui@refs/tags/v11.2.1` with `gitCommit`
  `fd26daf23f01683234d53e43a9823f10fd285706`, and the invocation
  `actions/runs/47932987382/attempts/1`. Its tlog entry is logIndex 4288967399. The document is
  equal to the seat's `attestations.json`.
- The tarball URL answered 200 with 1,180,562 B. Its sha1 and sha512 equal the shasum and
  integrity. It holds 929 entries summing to 3,274,331 B, and its `package/package.json` reads
  `@mkbabb/glass-ui` 11.2.1.
- Against the battery's pack (`a-5-verify-package.log`, on `72e05af35`): the battery's
  unpacked bytes are 3,274,331, the same. The published `dist/` is byte for byte the release
  worktree's `dist/` (`diff -rq`, no difference). That `dist/` holds 925 files, and with
  `LICENSE`, `package.json`, `MIGRATION.md` and `README.md` that makes 929. The compressed
  tarball is 238 B larger than the battery's local pack (1,180,324 B). With the contents equal,
  that is the gzip of a different npm.
- CHANGELOG: the package ships none. `files` is `["dist", "MIGRATION.md"]`, and 11.2.0's
  tarball (927 entries) has none either. So the 11.2.1 section was read at the tag's commit
  instead. "## 11.2.1 — 2026-12-07" is on top at line 3. The section runs 580 lines to
  "## 11.2.0", is equal to the seat's `step2-changelog-1121.md`, and `fd26daf23` leaves
  `CHANGELOG.md` unchanged.

### Step 3's part 4 and the leg check

- `x2-*-4.json` all have `rootDir` `/Users/mkbabb/Programming/.glass-release-1121/tests-visual`
  and the wrapper config. Their counts equal 11.2.0's `x-*-4.json`: chromium-phone 17 and 1
  skipped, chromium-desktop 18, webkit-phone 16 and 2 skipped, webkit-desktop 18. Each has 0
  unexpected and 0 flaky. "still · a Slider holds still under reduced motion" (line 482)
  passed on its first try in each. `chain-b4.sh` uses 11.2.0's part-4 grep, `(site|fade|fold|mark|press|still) · `,
  with `--workers=1`, WebKit under `guarded --exclusive webkit`. `b2-summary.txt` records the
  head `fd26daf23` and rc 0 for all four runs.
- `leg-check.mjs` carries the spec's read and zero test as at `fd26daf23`. `leg-check.json`
  has seven cases, each `ok`. The served page passes. A second leg with a clock on the track
  (`background-color`) or the thumb (`transform`), `all` on the track, `opacity` on the root and
  `background-color` on the plate each fail the zero test. `outline-color` alone on the fill
  passes. The spec's diff matches: the property and duration lists are paired as CSS repeats
  them, and only `outline-color` is exempt.

### Master

`master` is at `d53270d89`, "Merge release/11.2.1 (v11.2.1) into master", with parents
`a0658f98a` and `fd26daf23`. Its reflog entry is at 17:32:40. There is no `MERGE_HEAD`. `git
diff release/11.2.1 master -- src package.json CHANGELOG.md tests tests-visual` is empty, and
outside `docs/` the two are equal. `origin/master` and origin's `refs/heads/master` are both
`468f382cf`, `d53270d89` is not on it, and master is 456 commits ahead, unpushed.

### Private paths and ids

I grepped `git log -p --binary v11.2.0..fd26daf23` (18,207 lines) for `O41`, `O62`, `daraksha`,
`/Users/`, `.dev-logs`, `docs/tranches` and private addresses, on added lines and in messages.
There was no hit. None of the 197 changed paths is under `docs/`. The one binary,
`demo/public/icons/apple-touch-icon.png`, is the demo's 180 by 180 app icon. The one internal
name in a message is the recorded one, `23b08e18f`'s "As 3c24e5b4c on
inbound/atlas-fixes-on-11.1.0, unchanged."

### What is left

- The release worktree's `git status --porcelain --untracked-files=all` is empty. Neither
  wrapper is there (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`), nor the
  first attempt's `.rel-pf.config.ts`. It has no upstream.
  `.glass-release-1120` and `.glass-release-1112` are listed and left, as recorded.
- `DELETED.tsv` has `vite-cache-final2` at 17:33:17, and the path is gone. `rel-final/` is
  7.5 MB.
- No process names the release worktree, `glass-1121`, the wrappers or the leg check, and ports
  63894 and 63538 are free. There are five node listeners, none of them the seat's: the wedding
  servers on 4180, 4191 and 4192 (started 17:01), and two in the wi8 worktree
  (`.claude/worktrees/bl/dock/wi8/.m10-tip`), a preview on 5591 (16:31) and a dev server on 5594
  (17:26). The record's 5592 is no longer listening.
- The three landing parts' `SITES.md` differ from git only in their opening sentence, which now
  says 11.2.1 is published on `latest` (2026-12-07). The other mentions of 11.2.1 in them say it
  is out, or are about a site's own move (part three's line 213). The four record files that
  were modified before the merge stay modified. `register-lint.pattern` finds nothing in the
  second attempt's section of `PUBLISH.md` or in the lines added to the three files.

### Notes, not blocking

- The deploy ran origin master's `deploy-demo.yml`, so the two build checks 11.2.1 adds
  (`_redirects`, `icons/404.html`) did not run as steps. The record says so, and the
  served-build read covered the icons and the root miss.
- The record cites the provenance's sigstore entry (4288967399). The publish attestation has its
  own entry, 4288979044.
- `PUBLISH.md` lists a listener on 5592 at 17:33. At 17:37 it was 5594, from the same wi8
  worktree. Neither is the seat's.
