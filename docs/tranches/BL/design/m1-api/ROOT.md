# The 11.3.0 API lane, round 4: how it ran, and the trees that remain

Seat: Opus (claude-opus-5-5), build round 4, 2026-12-07, from soon after the round's instructions (19:33) to about 20:20 EST. LANDING.md has the two items' causes, cures and readings, the notes taken, the lines booked for the release cut, each row's state, stack, patch and sha256, and the witnesses. This file gives how the round ran, the machine events, and the trees that remain. Round 3's account of the re-cut and its cures stands in this file's git history (`76f8d099e`).

## How the round ran

1. The witnesses came first. Eight new or changed tests in four files (`ModalOverlay.test.ts`, `motion.test.ts`, `engine.test.ts`, `hidden-title.test.ts`) were run with src/ and demo/ at round 3's rows, and all eight failed there (`readings/r4/vitest-r4-witnesses-on-r3.txt`).
2. The cures and their docs were made as fixup commits on round 3's rows, then folded in with `git rebase --autosquash`, the sequence editor set to `:`. `r4-prefold` is the rows before the fold, and its tree equals `rows4`'s. `tools/r4/changelog.py` applied the round's CHANGELOG lines to row 18's `CHANGELOG.md` and to the record's `CHANGELOG-11.3.0.md`.
3. `tools/r4/witness.sh` ran the rows' runtime witnesses with src/ and demo/ at v11.2.1 and on the cure. `regen-exports` ran on the cure.
4. `tools/r4/cut.sh` cut the 19 rows, `cure.patch` and the sums, with the apply checks over `v1121` (`readings/r4/cut.txt`). Round 3's sums are kept in `readings/r4/SHA256SUMS-round3.txt`. `tools/r4/stacks.sh` checked each row that does not apply alone on the rows LANDING names (`readings/r4/stacks.txt`). The running lanes' patches were checked on a scratch index over `v1121` and over the cure, as the round-3 critic's `lanes.sh` does, pointed at `trees/r1` (`readings/r4/lanes.txt`).
5. `tools/r4/build.sh` built the witness page over v11.2.1 (`w-stack`), round 3's rows (`w-r3`) and the cure (`w-cure`), with every earlier round's mounts and `tools/r4/mounts/zlive.vue`. `tools/r4/probe.mjs` is the round-3 critic's probe with `plateOff` added and every value kept as a series. Chromium ran one guarded run per mode (`tools/r4/runs.sh`); WebKit ran its four modes in one guarded run under the lock (`tools/r4/webkit.sh`). `tools/r4/summary.py` reads the verdicts out of the JSON.
6. `tools/r4/gates.sh` ran on the cure, one heavy run at a time: the library build, a fresh `dist-demo/` and its eager graph, the full suite with the eight docs files CI checks out, and `vue-tsc` on src and tests.
7. SITES, LANDING and this file were written last and linted with `driver/register-lint.pattern`; no line matches. SITES carries no internal id, and neither do the cure's added src lines.

## Machine events

- **A refusal.** At 19:49:27 the guard refused the first Chromium browser run: the disk-low flag had been set at 19:34:36, at 31 GB free. It is logged in `readings/r4/machine.log` and was not retried. The seat waited on the flag file alone, with no run inside the wait. The flag cleared at 19:54:37, at 73 GB free, and the four Chromium runs then went once each, 19:54 to 19:59, all exit 0. The unit runs, the cut and the apply checks, none of them browser runs, ran while the flag stood.
- **WebKit.** Queued at 19:59:17 and took the lock at once; the four modes ran from 19:59:17 to 20:03:33, each exit 0 (`readings/r4/webkit.log`).
- **The gates** ran from 20:03 to 20:08, exit 0.
- **The zone and the disk.** The zone stood near 519,000 elements throughout, far under the line. Free disk was 31 GB at the refusal and 77 GB at the end.
- **A denial.** The permission check refused `rm -r` of `trees/r1/w-base` and `trees/r1/w-ch1`, round 2's stale witness pages, 1.7 MB in all. The command was not retried, and both remain (below).
- **A harness denial.** One command that ran an edit after a `cd` was refused whole, so the edit did not run. It was rerun with absolute paths and no `cd`.
- **zsh.** It does not split an unquoted `$x` into words, so a loop calling `build.sh $x` failed with "unbound variable" before building anything. Each build was then called with its arguments written out.
- **Browsers.** There was one browser per probe run and a context per cell, each closed in `finally`. No server ran: the pages were served by a Playwright route. No process from this seat remains.

## Trees that remain

- `trees/r1` (57 MB, `node_modules` a symlink to the main checkout) is its own git root, checked out on `rows4`. It is clean except the untracked `docs/` below.
  - Tags: `v1121` (the base, the archive of v11.2.1, `3fed899`), `base2`, `stack`, `stack-r1`.
  - Branches:
    - `rows4` (the 19 rows, `7bdac43`) and `r4-prefold` (before this round's fold);
    - round 3's `rows3` (`c5fa84a`), `r3-prefold`, `exp-h2title` and `base3`;
    - round 2's `rows2`, `rows`, `r2b`, `r2b-prefold`, `r2c-prefold`, `r2d-prefold`, `r2` and `stack2`;
    - round 1's `rows-r1` and `master`.
  - Regenerable, inside it:
    - the witness pages: `w-stack` (928K, v11.2.1), `w-r3` (940K, round 3's rows) and `w-cure` (944K), built by `tools/r4/build.sh`;
    - `w-src` (100K), the page's source copy;
    - round 2's stale pages, `w-base` (824K) and `w-ch1` (880K), whose removal was refused;
    - `dist` (5.3M), the cure's library build, and `dist-demo` (3.4M), the cure's demo build;
    - `docs/` (540K), the eight files CI checks out, from v11.2.1.
- No tree was removed this round, so `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line from it. The pages and builds are kept for the critic, who reads `w-stack`, `w-r3` and `w-cure`. They go when the lane closes.
- Nothing was written outside this record folder and its tree, apart from scratch indexes in the session scratchpad.

## Tools

| Tool | What it does |
|---|---|
| `tools/r4/witness.sh` | the rows' runtime witnesses with src/ and demo/ at a given revision, the tests at `rows4`, one guarded light run each |
| `tools/r4/changelog.py` | this round's CHANGELOG lines, applied to a CHANGELOG file's 11.3.0 section |
| `tools/r4/cut.sh` | the rows, `cure.patch`, `rows/SHA256SUMS` and the apply checks over `v1121` |
| `tools/r4/stacks.sh` | each stacked row applied on the rows LANDING names |
| `tools/r4/build.sh` | the witness page at a revision, into `trees/r1/w-<label>` |
| `tools/r4/probe.mjs` | `plateLive`, `plateOff` and `shrink` over `w-stack`, `w-r3` and `w-cure`, 60 frames a case, as series |
| `tools/r4/runs.sh` | one guarded Chromium probe run; `RM=1` and `SCHEME=dark` select the mode |
| `tools/r4/webkit.sh` | the four WebKit modes in one guarded run under the WebKit lock |
| `tools/r4/summary.py` | each case's verdict: the frames each leg changes over, a leg that lands in frame 1, and the list's moves, cuts and clipped frames |
| `tools/r4/gates.sh` | the library build, the demo build and its eager graph, the full suite and the typecheck, on the cure |
| `tools/r4/mounts/zlive.vue` | the round-3 critic's live-weight mount with `motion="off"` |
