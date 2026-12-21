# What remains on disk (the 11.4.0 landing, part 4, build seat, rounds 1 and 2)

Everything below is under
`/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/`, untracked in the
main checkout and never staged there. Nothing of this seat is in `/tmp` or the session scratchpad.
Every build, probe and browser run went through the guard, one run of this seat at a time
(`tools/queue.sh`, `tools/queue2.sh`), WebKit under `--exclusive webkit`.

`release/11.4.0` (the worktree `/Users/mkbabb/Programming/.glass-release-1140`) is at
`380ec2b57`, 121 commits on v11.3.1, `git status --porcelain` empty: this round's seven commits
(115 to 121) on the release seat's `e107a8169`, made in the worktree by the brief, none amended or
moved, none pushed. Its ignored `dist/`, `dist-demo/`, `tests-visual/.cache/` and
`tests-visual/test-results/` hold this seat's last build and runs; its `node_modules` is the
worktree's own install of the 11.4.0 lock, kept. The three untracked wrappers this seat put in it
(`.rel-vite.config.ts`, `tests-visual/.rel-exits.config.ts`, `.land4-browser.config.ts`) were
removed at 15:46.

## The records

- `LANDING.md`: the commits, each item with its cause, its cure or its ruling and its witness, red
  on `e107a8169` and green on the head; the whole exits gate and its A-B-A; the release's
  readings; the questions.
- `SITES.md`: 11.4.0's letters, part 3's carried forward with part 4's two items, signed
  "Thanks, Mike".
- `texts/`: `msg-<commit>.txt`, the commits' messages; `stage/`, the exits spec as it stood at
  `e107a8169`, at the end, and in between (item 2's cell alone), which `576956615` was committed
  from without an interactive add.
- `tools/`: the guard wrapper (`g.sh`, which waits out a disk refusal) and the seat's one slot
  (`seat.sh`), both the release seat's with their paths changed; the queues (`queue.sh`,
  `queue2.sh`); the witnesses' runner (`read.sh`, `read-inner.sh`, `reads3.sh`); the plate probe
  (`plate-probe.mjs`) and its table (`plate-table.mjs`); the head's readings (`head.sh`); the
  gate's parts (`x-project.sh`, `wk-batch.sh`), the cell-by-cell comparison (`x-diff.mjs`), the
  failed cells alone and A-B-A'd (`alone.sh`, `aba.sh`, the release seat's with their paths
  changed); part 3's `pack-diff.mjs` and `eager.mjs`; `plate-cure.patch`, the cure as first
  written, before commit 115; `aba-browser.sh`, the constellation file's A-B-A.
- `readings/`: every log and report, named in LANDING.

## Round 2 (16:16 to 16:24)

Round 2 made no commit: `release/11.4.0` is still at `380ec2b57`, and the worktree was only read
(`git log`, `git show`, `git ls-tree`, `git status`). It added `tools/turn.spec.ts`,
`tools/turn.config.ts` and `tools/turn.sh` (the turn cell and its runner), `readings/r2/` (the
turn's logs and reports, `runs.log`), and `texts/msg-319aba37e.txt` and `texts/msg-380ec2b57.txt`;
it corrected LANDING (B1) and added a line to SITES.md's head. `turn.sh` copied the cell and its
config into a tree's `tests-visual/` for one run and removed them when the run ended. In the
v11.3.1 archive nothing of round 2 is left.

## The trees

`trees/critic` remains (about 54 MB, 23 MB of it Vite caches in `.cache/`). It is the round-1
critic's: `git archive e107a8169` without `docs/`, its own git root, branches `master` (the seven
commits as `cure`, blob for blob `380ec2b57` outside `docs/`) and `wbase` (`e107a8169`'s source with
the head's witnesses). Its `node_modules` is a link to the release worktree's install: remove the
link first and never follow it. The permission check refused its removal at 16:15, so it stays.
Round 2 read the turn on it, checking out `master`, then `wbase`, then `master` again with
`git -C` and the checked path, so it now rests on `master` (the critic left it on `wbase`). Round
2's four empty Playwright output folders in its `.cache/` were deleted at 16:22 and logged; nothing
runs from it.

Round 2's own tree, `trees/r2-cache` (the v11.3.1 archive's private Vite cache and two empty output
folders, 10.9 MB), was deleted at 16:22 once the readings were taken, with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`.

Round 1's trees are gone. `trees/base` (a `git archive` of `e107a8169` without `docs/`, its own git root,
`node_modules` a link to the release worktree's, tagged `e107a8169`, `witnesses` and
`witnesses2`) and the five private Vite caches (`vite-cache-base`, `-head`, `-1131`,
`-head-vitest`, `-base-vitest`) were deleted at 15:48 once their readings were taken, each with a
line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (about 67 MB in all). A later round makes the
base tree again with `git archive e107a8169` and the witnesses from `texts/stage/` and the branch.

The release seat's v11.3.1 archive (`~/.dev-logs/glass-1140/rel-final/v1131-tree`) is not this
seat's. This seat read it and copied the two private-cache wrappers into it, as that seat's own
`aba.sh` does; they stay. No server, browser, queue or guard run of this seat is left: the queues
ended at 15:21 and the last browser run at 15:48. Round 2's last browser run ended at 16:21:51.
