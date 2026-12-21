# 11.4.0's release: the critique

## The publish check

An independent checker, claude-opus-5-5, 2026-12-21 from 09:11:16 to 09:13:35 (times from
`date`). Read-only: `git`, `git ls-remote`, the public registry over `curl`, `ps` and `lsof`, and
the seat's logs and reports in `~/.dev-logs/glass-1140/rel-final/`. No build, test or browser.

The release seat stopped at step 4 and published nothing. Every claim in `PUBLISH.md` that I
read holds, the stop is sound under step 4's rule, and nothing half-done is left.

**Nothing went out.**

- `git ls-remote origin` (09:11): no `refs/heads/release/11.4.0` and no `v11.4.0`; the newest tag
  is `v11.3.1` (`2065e7717` on `6d061ebb1`). No local `v11.4.0` in the release worktree or the
  main checkout.
- The registry (09:11:25): `latest` 11.3.1, `next` 11.2.0-rc.5, `release-10` 10.1.6; no 11.4
  version exists; the package was last modified 2026-12-16T19:17:36Z, the 11.3.1 publish.
- Master: the main checkout is on `master` at `bda400684`, its reflog holds only the
  orchestrator's commits, and no `MERGE_HEAD`. Neither `cc6edbad5` nor `e107a8169` is in master.
  `origin/master` is `468f382cf` (2026-12-01), so master was not pushed.
- With no push, tag, publish or deploy, the CI run, release run, provenance, integrity, shasum,
  attestations, tarball and deploy checks have nothing to read. None is claimed.

**The release worktree.** `/Users/mkbabb/Programming/.glass-release-1140` is on `release/11.4.0`
at `e107a816988b748cbab4d463503009d858042e64`. Its one parent is `cc6edbad5`, and its one change
is CHANGELOG line 3, from `2026-12-19` to `2026-12-21`. `git status --porcelain -uall` is empty.
The three wrappers (`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`,
`tests-visual/.rel-pf.config.ts`) are gone. The ignored files are only `dist/`, `dist-demo/`,
`node_modules/`, `tests-visual/.cache/` and `tests-visual/test-results/`. `v11.3.1..HEAD` is 114
commits over 214 files (11,340 insertions, 2,588 deletions), as the record says. `docs/precepts`
is `af883ee54` at the head, at `cc6edbad5` and at `v11.3.1`, and precepts' `main` on origin is
`af883ee54`.

**Step 3, spot-read on the unpushed range.** `O41|O62|daraksha-*.png` over `git log -p --binary
v11.3.1..HEAD`: 0. `O41|O62|daraksha` in the messages: 0. Added lines naming `/Users/` or
`.dev-logs`: 0.

**The install.** The worktree's `node_modules` is now its own directory with keyframes.js 6.6.1,
value.js 4.3.0 and fourier 0.2.0, the head lock's versions. The main checkout's `node_modules` is
untouched (modified 3 December), with keyframes.js 6.0.0 and value.js 4.0.0, which are v11.3.1's
lock versions. The archive at `rel-final/v1131-tree` links to it, so the A-B-A's 11.3.1 legs ran
on 11.3.1's own packages.

**The battery's readings.** `a-summary.txt` and `b-summary.txt` agree with the record's tables:
every chain step returns rc 0; the floors are green 3 passed, planted 2 failed and flood 1 failed,
each verifier rc 0; the renderer and the demo probe return rc 0. `x-compare.txt` shows 14 parts
equal to 11.3.1's reports. The two phone part 1s differ: webkit-phone 20/16/5 against 25/16/0,
and chromium-phone 27/3/11 against 38/3/0. The gate's config pins WebKit 2287
(`webkit-2287.config.ts`), as the record says. The landings read part 4 of the exits gate only,
as the record says (`land-1140*/LANDING.md`).

**The stop.** `aba-summary.txt` and the legs' logs show the following:

- webkit-phone: 5 cells fail alone and on B1, B2 and B3, and pass on A1 and A2.
- chromium-phone: 10 cells fail alone and on B1, B2 and B3, and pass on A1 and A2. The detented
  Sheet cell fails on A1 (11.3.1, load 23.3) and passes on every candidate leg, so it is
  correctly recorded as not a regression.
- The failed specs and their harnesses (`tests-visual/release-11-1-1.spec.ts`,
  `release-11-1-1-controls.spec.ts`, `release-11-1-1/`) do not change between v11.3.1 and the
  head. Only `release-11-1-1-reduce.spec.ts` changes. So the legs ran the same cells.

The figures in the record match the reports.

- SegmentedTabs: "strip: corner 9 on a 50 px box", with the plate and tabs at 6 px on 44 px, in
  both engines.
- The dock Select: "the phone Select opens as a sheet", received `null`.
- The glass attachment, light: the plate is `blur(20px) saturate(1.5)` at alpha 0.2196, and the
  rows read 6.45:1 and 3.75:1. On v11.3.1 the plate is `blur(22px)` at alpha 0.804, and the rows
  read 11.05:1 and 13.20:1.
- Dark: alpha 0.2588, rows 3.09:1 and 2.97:1. On v11.3.1: alpha 0.816, rows 7.61:1 and 6.50:1.
- Reduced transparency: `blur(0px) saturate(1.5)` where the cell asks for `none`.
- The phone DropdownMenu in the battery's chromium-phone part 1 keeps alpha 0.80 and 0.82, with
  rows from 5.79:1 to 11.73:1.

The causes the record names are the commits and CHANGELOG lines it cites: `b585625e2` (below
30rem a Select of seven options or fewer opens at its trigger; CHANGELOG line 596), and
`f7818e03b` and `26faba0f5` (the 6 px control corner and the touch tab's corner; CHANGELOG
line 37).

Every cited cell fails on all four candidate runs and passes on both 11.3.1 runs, so each is a
regression by step 4's rule, and the stop is the rule applied. One point for the ruling the
record asks for: part 1 of the landing found the same G7 change hiding the sheet's leave in BM-6's
exits witness and cured that witness (`11d827d9f`, `tests/components/presentations/`). The exits
gate's own Select cells in `tests-visual/release-11-1-1.spec.ts` were not touched, and because the
landings ran only part 4 of the gate, no reading reached them before this battery.

**Left running.** No process names `.glass-release-1140`, `glass-1140` or `v1131-tree`. No
listener's working directory is in them. The one node listener up at 09:13 (pid 72406,
`127.0.0.1:60115`) is another session's wedding probe, 29 seconds old. No guard run marker names
the seat's trees, and `seat.lock` and `seat.want` are gone.

**Deleted.** `DELETED.tsv` holds both caches at 09:09:14 (`vite-cache-final` 11,966,502 B,
`vite-cache-1131` 10,844,673 B). Neither directory exists.

**Not edited.** `land-1140-3/SITES.md`, since 11.4.0 is not on `latest`.

**For the next attempt.** The worktree's head `e107a8169` dates 11.4.0 to 2026-12-21. A publish
on any other day needs one more re-dating commit, as the record says. The 10 cells need the
orchestrator's ruling before step 4 can pass.

Verdict: clean. The record holds against the world. Nothing in the seat's work blocks; 11.4.0
stays stopped on the 10 cells above.

---

### Attempt 2 (checked 17:47:11 to 17:52)

An independent checker, claude-opus-5-5, from 17:47:11 to 17:52 (times from `date`). Read-only:
`git`, `git ls-remote`, `gh run view` (with `--log`), `gh secret list` for the secret's date
(names and dates only), `npm view`, `npm whoami`, the public registry over `curl`, `ps`, `lsof`,
and the seat's files in `~/.dev-logs/glass-1140/rel-final/r2/`. No build, test or browser.

Attempt 2 stopped at step 5, after the tag was pushed, because npm refused the publish. Every
claim in the record that I read holds, and the stop is sound. One thing is left half-done, the
state the brief does not allow: `v11.4.0` stands on origin with no 11.4.0 on npm. The seat cannot
cure it; the owner's act and a rerun of the failed job can.

**On origin (17:47:24).**

- `refs/heads/release/11.4.0` and `refs/tags/v11.4.0^{}` are both
  `380ec2b5777d4a8d8bbc0789f9d841be70464c42`. The tag object is
  `4d2763569db6341c1d6b7f940e7bcbda73b8ac44`, message "glass-ui v11.4.0", tagger time 17:38:35.
  The release worktree's head is the same commit, on `release/11.4.0`.
- The tag names `380ec2b57` itself. Attempt 2 added no commit; the one step-2 commit on the
  branch is attempt 1's `e107a8169` (the CHANGELOG date), which the brief keeps.
  `v11.3.1..v11.4.0` is 121 commits over 218 paths (131 `src/`, 65 `tests/`, 4 `tests-visual/`,
  4 `demo/`, 3 `scripts/`, 2 `docs/`, 9 at the root; 26 added, 1 deleted), as the record says.
- At the tag: `package.json` 11.4.0, CHANGELOG line 3 `## 11.4.0 — 2026-12-21`,
  `.bundle-ratchet` 3427117. `docs/precepts` is `af883ee54` at the tag and at `v11.3.1`, and
  precepts' `main` on origin is `af883ee54`.
- The tag push sent `v11.4.0` alone (`step5-push-tag.log`). No file under `.github/` changes
  between `v11.3.1` and the tag.
- No private path: `O41|O62|daraksha-*.png` over `git log -p --binary v11.3.1..v11.4.0` and over
  the messages, 0; added lines naming `/Users/`, `.dev-logs` or an address, 0. The two `docs/`
  paths were tracked at `v11.3.1` already. The three part-4 message lines the record quotes
  (`b816aae38`, `295244594`, `ec2198ec4`) read as it quotes them.

**The runs.**

- ci.yml 50915504200: push on `release/11.4.0` at `380ec2b57`, 22:33:15Z to 22:36:03Z,
  success, one attempt.
- release.yml 50916493122: tag `v11.4.0` at `380ec2b57`, 22:38:39Z to 22:42:26Z, failure.
  Steps 1 to 12 pass (test 22:40:10Z to 22:42:15Z); the dist-tag step prints "publishing 11.4.0
  as latest (registry latest: 11.3.1)". The publish step, 22:42:19Z to 22:42:22Z: 957 files,
  1.2 MB packed, 3.4 MB unpacked, shasum `e07438131e7ae3a2ad5049adb6b6b158dca7fdf4`, integrity
  cut short in the log; "Signed provenance statement"; transparency log index 4532993235; then
  E404 on the PUT. release.yml ends at the publish, so no later step was skipped.
- deploy-demo.yml 50917177107: workflow_run, skipped, its one job without steps. Nothing was
  deployed.

**The registry (17:47:42).** `latest` 11.3.1, `next` 11.2.0-rc.5, `release-10` 10.1.6; no 11.4
version; modified 2026-12-16T19:17:36Z. With no 11.4.0 there is no integrity, shasum,
attestation or tarball to read, and the record claims none.

**The cause.**

- `gh secret list`: `NPM_TOKEN` updated 2026-09-17T20:26:20Z; ninety days on is
  2026-12-16T20:26Z. 11.3.1's release run printed its publish at 19:11:26Z that day (the
  registry stamps 11.3.1 at 19:17:36Z; both are before 20:26Z), and its log carries the same
  notice on tokens that bypass 2FA, so that notice did not stop 11.3.1. The expiry is read from
  the secret's date, not from npm; it fits every fact here and none contradicts it.
- The 9.0.0 precedent holds: run 33273556530's attempt 1 (2026-08-29) met E404 after a signed
  statement; the secret was set at 20:26:20Z on 2026-09-17, attempt 3 started three seconds
  later and published. All three attempts packed shasum `a4446ab0d0ff…`, so a rerun builds the
  same tarball.
- `npm whoami` on this Mac: E401.

**The tarball against the battery.** The battery's pack is gone, so its sha256 cannot be set
against CI's sha1. The file list stands in: CI's 957 names are the worktree's 953 `dist/` files
(built at `380ec2b57` in 4a, 16:49:41), content-hashed chunk names included, plus `LICENSE`,
`MIGRATION.md`, `README.md` and `package.json`. `verify:package`'s report reads CLEAN at 11.4.0
with 212 claims, 484 declarations, 157 CSS files, roster 297 = 297, ratchet 3,427,117, pack
1,225,291 B, sha256 `ac0bdddb72a6…`; CI's "3.4 MB unpacked" agrees.

**The battery.** `a-summary.txt` and `b-summary.txt` match the record's tables: every chain step
rc 0, the floors green 3 passed, planted 2 failed and flood 1 failed with each verifier rc 0, and
all 16 exits parts rc 0. `x-compare2.txt` sets every part equal to part 4's report and prints no
differing cell; each part 1 has 5 more passing cells than 11.3.1's.

**Master.** On `master` at `956542083`, no `MERGE_HEAD`, and `380ec2b57` is not in it. The merge
base is `6d061ebb1`. Master's commits since then touch only `docs/` and none of the 218 release
paths, and its 1,587 status lines now (the record read 1,354 at 16:50; other sessions write
there) touch none of them either. `origin/master` is `468f382cf`, 648 commits behind; master was
not pushed.

**The release worktree.** `git status --porcelain --ignored -uall` shows only the ignored
`node_modules/`, `dist/`, `dist-demo/`, `tests-visual/.cache/` and `tests-visual/test-results/`;
no `.rel-*` file is left. `dist/index.d.ts` is there.

**Left running.** No process names `.glass-release-1140`, `glass-1140` or `v1131-tree`. The node
listeners at 17:49 (pids 40887, 47693, 6493) are other sessions' (the wedding, sci-report and
eddiediff trees), as are all eight guard run markers.

**Deleted.** `DELETED.tsv` holds `r2/vite-cache-final` (11,973,708 B) at 17:44:02, and the
directory is gone.

**Not edited.** `land-1140-3/SITES.md` is clean in the main checkout, last written at 08:02. Its
only lines that say 11.4.0 is due are the three "once the candidate is under `next`" asks, at
lines 213 to 214, 430 to 431 and 505 to 506 (the record gives the first as 214, its second
line); no letter gives a byte figure.

**Smaller claims.** The guard's zone line is 20,000,000, raised on 2026-12-17 (`guarded` line
173). No token value is in `r2/`. PUBLISH.md passes the register lint.

**Blocking.** `v11.4.0` is on origin and 11.4.0 is not on npm. The cure is the record's own: the
owner connects npm's trusted publisher for `@mkbabb/glass-ui` (user `mkbabb`, repository
`glass-ui`, workflow `release.yml`) or sets a new `NPM_TOKEN`; then
`gh run rerun 50916493122 --failed --repo mkbabb/glass-ui`, the registry wait and reads, the
deploy, the merge, the record and the SITES lines. The tag stays where it is; deleting it would
not cure this.

**For the rerun.**

- GitHub reruns a run for 30 days after it starts, so 50916493122 can be rerun until about
  2027-01-20 22:38Z. Past that, a release run needs the tag pushed again, which the brief
  forbids, so a later finish needs the orchestrator's ruling.
- The publish log's notice says npm is restricting tokens that bypass 2FA for direct publishing.
  A new token may meet that restriction; the trusted publisher needs no token.
- No step before the tag read the secret's age. A release that publishes with `NPM_TOKEN` can
  read `gh secret list` before tagging and stop while the secret is 90 days old or more.

Verdict: holds after fixes. The record holds against the world and the stop is sound. The one
blocking item is the tag without a publish, which waits on the owner's act and the rerun.
