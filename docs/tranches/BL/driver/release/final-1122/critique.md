# 11.2.2: the release critique

## The publish check

An independent checker, claude-opus-5-5 (asserted at the start), 2026-12-08 from 07:18:54 to
07:23 EST (times from `date`). It ran no build, test or browser. It read git, `git ls-remote`,
`gh run view`, `npm view`, the public registry (the document, the attestations and both
tarballs), the seat's logs in `~/.dev-logs/glass-1122/rel-final/` and `PUBLISH.md`.

**Verdict: the record holds.** 11.2.2 is on npm as `latest` with provenance, built from the
tag's commit, deployed from CI, and merged into master, which is not pushed. Every claim below
was read against the world; none fails.

### The commit, the branch and the tag

- `git ls-remote origin` (07:18:54, again at 07:22:42): `refs/tags/v11.2.2` is the tag object
  `ce8a5004a767b24151e790087736e4551467aa98`, peeled to
  `3dcbcec546ba9d1ca453881c4586bf1013a3f2fa`; `refs/heads/release/11.2.2` is the same commit.
  The local tag and branch agree. The tag's message is "glass-ui v11.2.2", tagger time
  07:04:25 EST.
- `3dcbcec54`'s one parent is `6f79d9e95`, the commit the landing closed at. Its diff is one
  line of `CHANGELOG.md`: `## 11.2.2 — 2026-12-07` to `## 11.2.2 — 2026-12-08`. At
  `6f79d9e95` the heading read 2026-12-07, so the date commit was due under step 2.
- `v11.2.1` is an ancestor; `v11.2.1..6f79d9e95` is 16 commits and `v11.2.1..v11.2.2` is 17,
  so nothing on the branch was amended, rebased or dropped.

### The runs

- **ci.yml 48055165240**: push on `release/11.2.2` at `3dcbcec54`, attempt 1, success, every
  step (npm ci, typecheck, demo:dist:build, build, test).
- **release.yml 48055912184**: push of `v11.2.2` at `3dcbcec54`, attempt 1, success, every
  step. The log reads "publishing 11.2.2 as latest (registry latest: 11.2.1)", then `npm
  publish --ignore-scripts --access public --provenance --tag "latest"`, the pack notice
  (version 11.2.2, shasum `7c6fb13e...`, 929 files), "Signed provenance statement with source
  and build information from GitHub Actions", transparency log index 4298690062, and
  "+ @mkbabb/glass-ui@11.2.2" at 12:09:05Z.
- **deploy-demo.yml 48056711272**: workflow_run, attempt 1, success (the newest deploy run; no
  later attempt). It checked out `3dcbcec546ba9d1ca453881c4586bf1013a3f2fa` with `TAG:
  v11.2.2`, read `latest` 11.2.1 on tries 1 to 16, then "npm latest = 11.2.2: deploying
  v11.2.2" at 12:13:28Z, deployed https://cf5948da.glass-8m7.pages.dev, and logged
  "lineage PASS: a Production deployment references 3dcbcec." and "served-build PASS". Its
  head SHA is origin's master `468f382cf`, as a workflow_run run's is; the built commit is the
  tag's. The Pages list shows one new Production deployment (`3dcbcec`) after 11.2.1's
  (`fd26daf`), so nothing else was deployed.

### The registry and the tarball

- `npm view` and the registry document: `latest` 11.2.2, `next` 11.2.0-rc.5, `release-10`
  10.1.6. The 11.2.2 entry: `gitHead` `3dcbcec54...`, integrity
  `sha512-AThkyo0K/faP9NOiV6w5BNVRjYdGsamkDW49WF0wy1KRXW5vsTkE/Y1/Y04JJjTOLemtfkvtG+JGtnAuh2WbJg==`,
  shasum `7c6fb13ed841f140c30517781aa3d4d099a9d251`, fileCount 929, unpackedSize 3,284,202,
  published 2026-12-08T12:13:14.680Z.
- The attestations (`/-/npm/v1/attestations/@mkbabb%2fglass-ui@11.2.2`): npm publish v0.1 and
  SLSA provenance v1. Both subjects carry the sha512 that the integrity decodes to. The
  provenance names `.github/workflows/release.yml` at `refs/tags/v11.2.2`, the resolved
  dependency `git+https://github.com/mkbabb/glass-ui@refs/tags/v11.2.2` at gitCommit
  `3dcbcec546ba9d1ca453881c4586bf1013a3f2fa`, and the invocation
  `actions/runs/48055912184/attempts/1` on a GitHub-hosted runner.
- The tarball URL answered 200. Its sha1 and sha512 equal the shasum and integrity. 929
  entries, 3,284,202 B unpacked, 1,183,309 B. Its `package.json` reads 11.2.2 and equals the
  tag's byte for byte.
- Against the battery's pack: `a-5-verify-package.log` is CLEAN for 11.2.2 at `3dcbcec54`,
  ratchet 3,284,202 equal to the pack's unpacked bytes, no increase, roster 292 = 292, pack
  1,182,814 B. The published tarball unpacks to the same 3,284,202 B; `.published-roster` has
  no change since `v11.2.1`, and 11.2.1 also shipped 929 files.
- The bytes in `step7-bytes-published.txt`, spot-read from this download: `dist/dock.js`
  105,994 B raw, 30,847 B at gzip -9; `run.css` 18,708 raw, 2,381 gzipped; `touch-floor.css`
  1,519. Each equals the file.

### The battery's records

`steps.log`, `a-summary.txt` and `b-summary.txt` all name head `3dcbcec54`. The unit run reads
362 files, 3,171 passed and 5 expected fail; the browser run 10 files, 126 passed; typecheck and
build rc 0. The floors' verifier lines read GREEN, then "2 floors RED-ed" on `--plant=all`, then
"1 floors RED-ed" on `--plant=blob-flood`; the renderer is Chrome for Testing 149.0.7827.55 on
ANGLE Metal, Apple M5 Max. The demo probe JSON has `bad: false`, `drew: true`, and 11 routes at
200 with 0 errors and every canvas drawing. Each of the 16 exits reports, read here against
11.2.1's (`x-*-{1,2,3}.json`, `x2-*-4.json`), has the same expected and skipped counts, with 0
unexpected and 0 flaky. No cell failed, so no A-B-A was owed.

### Master

Master in the main checkout is at `dba0f77190279fbb81f95f9643e9f78a48eaa0a6`, "Merge
release/11.2.2 (v11.2.2) into master", parents `8f177b592` and `3dcbcec54`. No merge is in
progress. `git diff release/11.2.2 master -- src package.json CHANGELOG.md tests` is empty,
and no path outside `docs/` differs. Origin's master is still `468f382cf`; master is 491
commits ahead, unpushed.

### Private paths and ids

- `git log -p --binary v11.2.1..v11.2.2` (the 17 commits the push added; every older commit is
  under the `v11.2.1` tag already on origin): 0 hits for `O41`, `O62`, `daraksha`, `.png`,
  `/Users/`, `.dev-logs`, `docs/tranches` and `mkbabb/Programming`, and no binary patch. The
  paths changed are `src/`, `tests/`, `.bundle-ratchet`, `CHANGELOG.md`, `package.json` and
  `package-lock.json`, nothing else.
- The unpacked tarball: no private path. One `O62` match sits inside base64 font data in
  `dist/styles/fonts.css`, the same bytes as in 11.2.1; it is not a path.
- The seat's id patterns over the 17 messages find "lane" in `69f12f2c0` and `ad5ea2b5a`, as
  `PUBLISH.md` records; "the row" in `19218a4da` and `6f79d9e95` is recorded there too. The
  CHANGELOG 11.2.2 section at the tag (73 lines, equal to the seat's step 3 dump but for the
  date) has no hit for the id patterns or `register-lint.pattern`.

### What is left

- The release worktree `/Users/mkbabb/Programming/.glass-release-1122` is on `release/11.2.2`
  at `3dcbcec54`, `git status --porcelain` empty. `.rel-vite.config.ts`,
  `tests-visual/.rel-exits.config.ts` and `tests-visual/.rel-pf.config.ts` are gone.
  `package.json` reads 11.2.2, `.bundle-ratchet` 3284202, and `dist/index.d.ts` exists.
- `seat.lock` is gone, and no process names the worktree, `glass-1122`, `rel-final` or the
  probe's port. The three node listeners (4180, 4191, 4192) are wedding-repo Vite servers
  started at 03:01, before the seat began.
- The two deletions `PUBLISH.md` names are in `~/.dev-logs/disk-reclaim/DELETED.tsv` at
  07:16:57. This check's own registry downloads in its scratchpad were deleted at 07:22:35 and
  logged there.
- `land-1122/SITES.md` is modified, not committed. The diff changes the four letters' opening
  lines to say 11.2.2 is published, and the byte lines to cite the published package, with
  re-wrapped lines inside the quoted letter; no other line moves. No line in the file still
  calls 11.2.2 next, coming or due. `register-lint.pattern` finds nothing in it, in
  `PUBLISH.md` or in this file.

### Notes, not blocking

- `CHANGELOG.md` is not in the tarball: `files` is `dist` and `MIGRATION.md`, as in 11.2.1.
  The 11.2.2 section is read at the tag instead.
- The battery's pack JSON records bytes, not an entry count; the 929 comes from the release
  run's pack and the registry, and the unpacked bytes agree to the byte.
- The tests added in `57e24e864` and `afc09b646` name "the owner, 2026-12-07"; they are on the
  public branch, not in the package. The seat recorded them, as the brief asks for ids.
