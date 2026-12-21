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
