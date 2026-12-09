# The 11.3.0 landing's build seat: how it ran, and what remains

## Round 5 (claude-opus-5-5, 2026-12-08 23:42 to 00:28 on the 9th)

Read first: `critique.md` (round 4's critic: two blocking items, two notes), the orchestrator's
round 5 brief, LANDING, ROOT, SITES, the critic's witnesses in `readings/critic-r4/tests/` and its
`cure-sketch.patch`. The two items were cured at their root in one commit (51) with its unit
cases, the browser cells in the next (52), the CHANGELOG's and README's lines in a third (53),
and the ratchet rebound (54); LANDING's "Round 5" section names each cure and witness.

How it ran:
1. The cure and its unit cases in the worktree; the unit file green, then red with the cure's
   source reversed (`git apply -R readings/r5/fix-src.patch`) and applied back; the critic's
   `critic4.test.ts` and round 3's `critic3.test.ts` were copied into the worktree's
   `tests/r5-critic/` for one run beside Constellation's unit folder and removed. The new browser
   cells ran once in Chromium on the worktree before the commits. Never a reset, a stash or a
   checkout in the worktree.
2. One scratch tree, `trees/r5`: a git archive of `659ce29c0` without `docs/`, its own git root,
   `node_modules` a symlink to the main checkout's, the critic's `critic4.browser.test.ts` and its
   fixture untracked in `tests/r5-critic/`. Each red reading reversed the cure's source there and
   set it back with `git -C <tree> checkout HEAD -- src`.
3. One WebKit lock on `trees/r5` (`tools/r5-webkit.sh`): Constellation's browser file and the
   critic's witness on the cure, the new cells and the critic's count dip and `pinNodeSame` on
   `de601cf13`, then test:browser in WebKit with the critic's file left out.
4. `tools/r5-chromium.sh` ran the same three in Chromium on `trees/r5`, and `tools/r5-head.sh`
   read the head in the worktree (build, `npm pack`, typecheck, demo build, the full suite,
   verify:package, regen-exports), each step through `tools/r5-step.sh`, which holds a seat lock
   (`readings/r5/.seat`) that the WebKit batch takes too and waits while that batch holds the
   WebKit lock, so no two heavy runs of this seat overlapped.

Tools added: `tools/r5-step.sh`, `tools/r5-webkit.sh`, `tools/r5-chromium.sh`, `tools/r5-head.sh`,
`tools/r5-summary.py` (each witness run's cells, and the readings their failures carry).

### Trees that remain

None: `trees/` is empty. The release worktree holds the head's own builds, `dist/` (built at
`20a46669c`, whose package files equal the head's: commit 54 changes `.bundle-ratchet` alone) and
`dist-demo/` (built at `20a46669c`), both ignored by git, and its tree is clean at `14698ffe7`.

### Deleted

`trees/r5` (30 MB), the scratch tree, its `node_modules` link removed as a link, at 00:26:27 once
its readings were taken; logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

### No process remains

Every browser run went through `guarded`, the WebKit batch through `guarded --exclusive webkit`
(queued 23:50:57, the lock held 23:53:42 to 00:11:24), one browser per run with a context per
cell, closed in `finally`. No server was started. The seat lock is released, and none of this
seat's processes remains.

## Round 4 (claude-opus-5-5, 2026-12-08, from 15:05)

Read first: `critique.md` (round 3's critic: one blocking item, four notes), LANDING, ROOT and
the critic's witnesses in `readings/critic-r3/tests/`. The item was cured at its root in one
commit (45) with its browser cells (46), the notes taken in commits 47 to 49, and the ratchet
rebound (50); LANDING's "Round 4" section names each cure and witness.

How it ran:
1. The re-pin step and its unit cases in the worktree; the unit witnesses green, then red with
   the step's source reversed (`git apply -R readings/r4/fix-src.patch`) and applied back, the
   critic's `critic3.test.ts` beside them; the browser file in Chromium the same way, with the
   critic's `reseed.browser.test.ts`. The critic's files were copied into the worktree's
   `tests/r4-critic/` for those runs and removed before the head was read. Never a reset, a
   stash or a checkout in the worktree.
2. One scratch tree, `trees/r4`: a git archive of the head (`540e897ae`) without `docs/`, its own
   git root, `node_modules` a symlink to the main checkout's, the private-cache wrappers and the
   critic's reseed witness copied in, untracked.
3. One WebKit lock on `trees/r4` (`tools/r4-webkit.sh`): the browser file and the critic's
   witness on the head, on round 3's head (the step reversed) and on round 2's head (round 3's
   clock reversed after it), the source set back from the tree's own commit; test:browser in
   WebKit; the exits gate's part 4 in its WebKit projects.
4. `tools/r4-head.sh` read the head in Chromium, each step through `tools/r4-step.sh`, which
   holds a seat lock (`readings/r4/.seat`) that the WebKit batch takes too and waits while that
   batch holds the WebKit lock, so no two heavy runs of this seat overlapped. `tools/r4-chromium-r2.sh`
   read round 2's head in Chromium on `trees/r4`; `tools/r4-chromium-extra.sh` read the critic's
   reseed witness on the head and the scratch resize probe there.
5. The run log's "exit" figures after each vitest call in `tools/r4-webkit.sh` read 0 whatever
   the run did (the `$(date)` in the same `echo` resets `$?`); the result files are the record.

Tools added: `tools/r4-step.sh`, `tools/r4-webkit.sh`, `tools/r4-head.sh`, `tools/r4-chromium-r2.sh`,
`tools/r4-chromium-extra.sh`, `tools/r4-summary.py` (the witness runs' cells and the readings
their failures carry); `readings/r4/tests/resize.browser.test.ts`, the scratch resize probe.

### Trees that remain

None: `trees/` is empty. The release worktree holds the head's own builds, `dist/` (built at
`540e897ae`, whose package files equal the head's: commit 50 changes `.bundle-ratchet` alone) and
`dist-demo/` (built at `de601cf13`), both ignored by git, and its tree is clean at `de601cf13`.

### Deleted

Each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, at 15:56:11, once their readings were
taken: `trees/r4` (30 MB), the scratch tree, its `node_modules` link removed as a link; and
`trees/vite-cache` (10 MB), the exits gate's private Vite cache.

### No process remains

Every browser run went through `guarded`, the WebKit batch through `guarded --exclusive webkit`
(the lock held from 15:19:31, the minute it was queued, to 15:36:05), one browser per run with a
context per cell, closed in `finally`; the exits gate's demo servers were Playwright's own. The
seat lock is released, and none of this seat's processes remains.

## Round 3 (claude-opus-5-5, 2026-12-08, from 13:32)

Read first: `critique.md` (round 2's critic: two blocking items, four notes), LANDING, ROOT,
SITES, and the critic's witnesses in `readings/critic-r2/tests/`. Each item was cured at its root
in its own commit on top (40 to 42), the ratchet measured again (43), and the critic's note on
the trigger taken (44); LANDING's "Round 3" section names each cure and witness.

How it ran:
1. The clock's fix and its unit cases in the worktree; the unit witnesses green, then red with
   the fix's source reversed (`git apply -R readings/r3/fix-src.patch`) and applied back; never
   a reset, a stash or a checkout. The critic's `pause-drift.test.ts` was copied into the
   worktree for those two runs and removed. The browser cases the same way in Chromium.
2. One scratch tree, `trees/r3`: a git archive of the head (`df1c22412`, then the trigger
   commit's test diff on top), without `docs/`, its own git root, `node_modules` a symlink to
   the main checkout's, the private-cache wrappers copied in.
3. Two WebKit locks on `trees/r3`: `tools/r3-webkit.sh` (test:browser in WebKit, the
   Constellation witness with the fix reversed and restored, the exits gate's part 4 in its
   WebKit projects) and `tools/r3-webkit2.sh` (the shadow-root witness after the trigger cells).
4. `tools/r3-head.sh` read the head in Chromium, each step through `tools/r3-step.sh`, which
   holds a seat lock (`readings/r3/.seat`) that the WebKit batches take too, so no two heavy
   runs of this seat overlapped; from 14:16 a step also waits while a WebKit batch holds the
   WebKit lock, so that lock is not held idle behind a Chromium step.

Tools added: `tools/r3-step.sh`, `tools/r3-head.sh`, `tools/r3-webkit.sh`, `tools/r3-webkit2.sh`,
`tools/r3-ratchet.py` (two `npm pack --dry-run --json` listings, file by file).

### Trees that remain

None: `trees/` is empty. The release worktree holds the head's own builds, `dist/` (built at
`df1c22412`, whose package files equal the head's) and `dist-demo/` (built at `c7d8cadd4`), both
ignored by git, and its tree is clean at `80ec2eb80`.

### Deleted

Each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
- `trees/critic-r2` (34 MB) and `trees/critic-r2-patches` (732 KB), the round 2 critic's tree
  and patches, which its record says can go once read, at 13:49 (the permission check let
  `rm -rf` through this time);
- `trees/r3` (30 MB), the scratch tree, and `trees/vite-cache` (10 MB), the exits gate's private
  Vite cache, at 14:24:30, once their readings were taken.

### No process remains

Every browser run went through `guarded`, the WebKit runs through `guarded --exclusive webkit`,
one browser per run with a context per cell, closed in `finally`; the exits gate's demo servers
were Playwright's own. The seat lock is released, and none of this seat's processes remains.

## Round 2 (claude-opus-5-5, 2026-12-08, from 11:54)

Read first: `critique.md` (round 1's critic, five blocking items), LANDING, ROOT, SITES, and the
critic's witnesses in `readings/critic-r1/tests/`. Each item was cured at its root in its own
commit on top (34 to 37), then the boot graph (38) and the ratchet (39) measured again; LANDING's
"Round 2" section names each cure and witness.

How it ran:
1. The four fixes in the worktree, their unit suites (sheet, dialog, the shared overlay, motion:
   62 files, 411 tests) and the build and typecheck, then a commit each.
2. One scratch tree, `trees/r2`: git archives of v11.2.2 ("base"), round 1's head `d4f549d19`
   ("r1") and the fixes' head `fb28b7742` ("fix"), each a commit in the tree's own git root, then
   the final head `fb3bb470c` ("final"); `node_modules` a symlink to the main checkout's. Its
   `tests/critic/` holds the critic's two witnesses, its `tests/r2/` the flip probe, both untracked.
   `tools/r2-run.sh <engine> <state...>` sets `src` to a state's tree and runs the witnesses,
   restoring the fix's `src` after each.
3. Chromium on fix, r1 and base; the unit states; round 1's head built in the tree for the ratchet
   and the eager graph's file-by-file comparison; the two rebinds.
4. One WebKit lock (`tools/r2-webkit.sh`): the witnesses on fix, r1 and base, test:browser on the
   head, and the exits gate's part 4 in its WebKit projects on `trees/r2` with the private-cache
   wrappers. `tools/r2-head.sh` read the head in Chromium after it, each step waiting while the
   WebKit batch ran.

Tools added: `tools/r2-run.sh`, `tools/r2-webkit.sh`, `tools/r2-head.sh`, `tools/r2-summary.py`
(the flip and shadow-bare reads summarized), `tools/eager.py` (the demo's eager files by size),
and `tools/r2-flip-read.browser.test.ts`, a copy of the flip probe that ran from the tree's
`tests/r2/` (the witness's reads printed for glass's flip and a site's, with the critic's ground
beside the witness's). The critic's two witnesses ran from the tree's `tests/critic/`, copied from
`readings/critic-r1/tests/`.

### Trees that remain

None: `trees/` is empty. The release worktree holds the head's own builds, `dist/` and
`dist-demo/` (both ignored by git), from round 2's reading at `fb3bb470c`, and its tree is clean.

### Deleted

Each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, at 13:08, once the readings were taken:
- `trees/r2` (40 MB), the scratch tree with its four states and the witnesses;
- `trees/vite-cache` (11 MB), the exits gate's private Vite cache.

### No process remains

Every browser run went through `guarded` (the WebKit batch through `guarded --exclusive
webkit`), one browser per run with a context per cell, closed in `finally`; the exits gate's demo
servers were Playwright's own. None of this seat's processes remains.

## Round 1

Seat: Opus (claude-opus-5-5), round 1, 2026-12-08. The first attempt ran from 07:23 to 07:40 and
stopped on the account's usage limit; it committed the API lane's rows 1 to 14 and the Sheet's
carrier fix, and left the development-warning gate uncommitted with its readings in
`readings/b1/` and `readings/b2/`. The resumed attempt ran from 09:31. It read the branch, the
worktree's diff and the readings first, found the uncommitted diff equal to
`readings/b2/fix-src.patch` (the source the gate read green), kept it, added the Dialog README's
line, and committed it as commit 15. LANDING.md has every commit, its row, witness and state.

### How it ran

1. The API lane's remaining rows (15 to 17) and the ruling's comment note, then T-17's rows,
   each applied by `tools/apply-row.sh` (three-way, CHANGELOG.md and the boot-graph gate left out,
   a commit per row). The depth row was applied by hand so the precepts gitlink went into its
   commit.
2. T-17's fix and its two code notes, witnessed red and green by reversing the fix's source patch
   (`readings/t1/fix-src.patch`) in the worktree for the red run and applying it back; never a
   reset, a stash or a checkout. The same for the shadow-root row (`readings/s1/fix-src.patch`).
3. WebKit ran in a scratch tree (`trees/wk`, a git archive of the head made its own git root), so
   the worktree never waited on the lock with a fix reversed: `tools/wk-batch.sh` under one
   `guarded --exclusive webkit` call per batch.
4. The shadow-root witness also ran on v11.2.2 itself: a git archive of the tag with the three
   test files (`trees/v1122`, since deleted).
5. The version commit, the boot-graph rebind, the ratchet rebind, regen-exports, then
   `tools/read-head.sh` for the head's readings and the exits gate's part 4.
6. `tools/lane-probes.sh` ran the lanes' own probes on the head. In Chromium the API lane's
   probe found a Sheet mounted open under Reduce Motion throwing in its setup, a fault of the
   shadow-root commit. I stopped that run's WebKit block while it waited for the lock, fixed the
   Sheet with its witness (commit 32), rebound the ratchet (commit 33), and read the head and the
   probes again (`readings/head2/`, `readings/probes2/`).

### Tools

- `tools/apply-row.sh`: one lane row onto the worktree, three-way, committed.
- `tools/wk-batch.sh`: witnesses in WebKit on a tree, as it stands and with a fix reversed.
- `tools/read-head.sh [out]`: the head's build, typecheck, demo build, full suite, test:browser in
  both engines, verify:package, and the exits gate's part 4 in all four projects.
- `tools/api-build.sh`, `tools/api-probe.mjs`: the API lane's witness page and probe, over
  `trees/wk`.
- `tools/lane-probes.sh [out]`: the API lane's probe and T-17's Constellation probe on the head, in
  Chromium and then WebKit.

### Trees that remain

None: `trees/` is empty. The release worktree holds the head's own builds, `dist/` and
`dist-demo/` (both ignored by git), from the second reading at `d4f549d19`.

### Deleted

Each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
- `trees/pack` (2.3 MB), the two tarballs the ratchet was read from, at 10:01.
- `trees/v1122` (29 MB), v11.2.2 with the shadow-root witness, read in both engines, at 10:01.
- `trees/pack` again (1.2 MB), the fixed head's tarball, at 10:32.
- `trees/wk` (32 MB), the copy of the head the WebKit witnesses, the exits gate and the lanes'
  probes ran in, with the private-cache wrappers, at 11:35.
- `trees/vite-cache` (10 MB), the exits gate's private Vite cache, at 11:35.

### The precepts repository

`/Users/mkbabb/Programming/glass-ui/docs/precepts` is on main at `af883ee54`, one commit ahead of
origin/main (`576ef9d`), unpushed (LANDING.md, "The precepts").
