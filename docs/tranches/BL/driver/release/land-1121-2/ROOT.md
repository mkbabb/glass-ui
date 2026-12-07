# glass-ui 11.2.1, part two: the trees the landing leaves

Build seat, rounds 1 and 2, `claude-opus-5-5`.

## What stays

- **The release worktree**, `/Users/mkbabb/Programming/.glass-release-1121`, on `release/11.2.1`
  at `c19ea82d7`. It is the branch the release is cut from, so it stays. Its working tree is
  clean. Its ignored `dist/` and `dist-demo/` are round 2's head reads' builds (of `3198525fd`,
  whose tree differs from the head only in `CHANGELOG.md`); the next build replaces them.
  `node_modules` is a link to the main checkout's.
- **The landing's logs**, `~/.dev-logs/glass-1121/land2/` (round 1) and
  `~/.dev-logs/glass-1121/land2r2/` (round 2): the commit messages (`msg/`), the patches the
  branch took (`patches-final/`, 22; `patches/`, six), the head's reads (`head/`), the measures
  (`measure1/`, `bytes/`, `measure/`), the unit runs red and green (`b1-*`, `s2-*`, `b2-units`),
  the witness runs' logs, `runs.txt` (round 2's timeline) and the seat locks (`seat.lock`, empty
  files). They are logs, not trees.
- **The records, tools and readings** in this folder: LANDING, SITES, this file, `critique.md`
  and `critic/` (the critic's round 1), `tools/` (round 2's under `tools/r2/`; `tools/node_modules`
  is a link to the main checkout's) and `readings/` (round 2's under `readings/r2/`, with its
  shots in `readings/r2/shots` and `readings/r2/dock-shots`).

## The scratch tree

The first landing's scratch tree, `../land-1121/trees/stack`, carried both rounds. It stays for a
person to remove with the first landing's trees (its ROOT says why the permission check keeps
them):
- Branch `land2r2` at `b29c09c`, checked out, its working tree clean: round 2's six commits over
  `land2` (`ac39239`), with the release head's tree outside `docs/` (`af734d67`). `land2` is
  round 1's series; `land2-lane` the same series before the author reset, `land2-pre` the order
  tried first; tags `fission-top` and `fission-press` mark the capsule's rows and its press cure
  (in `land2-lane`'s history); `refs/remotes/cf/{r2,land-cure}` and `refs/remotes/dk/{r4,h1121}`
  are the two lanes' branches, fetched read-only from their own trees. The first landing's `stack`
  and `dry` branches and tags are unchanged.
- Its untracked and ignored files are the first landing's and other seats' (`slim*`, `w-src`,
  `tests-visual/…`, `.rel-vite.config.ts`; its ROOT lists them); this landing added none that
  remain. It added one line, `ref-*`, to the tree's `.git/info/exclude` (round 1).

## What this landing deleted

Each removed with `git -C <the scratch tree> clean -X -d -f -- <path>` (all excluded from its
git) after its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
- Round 1, at 05:52 and 05:53: the witness page exports `ref-head` (9.8 MB), `ref-base` (9.8 MB),
  `ref-fission` (9.0 MB) and `ref-v1120` (8.9 MB), and the scratch tree's `dist/` (5.2 MB) and
  `dist-demo/` (3.4 MB).
- The critic's round-1 tree, `trees/critic` in this folder (48 MB), is gone too (logged at 06:41).
- Round 2, at 07:52: the scratch tree's `dist/` (5.2 MB) and `dist-demo/` (3.4 MB), built for the
  boot graph, the pack and the byte figures.
- Round 2, at 07:58 (`ref-base`, once both engines' base paint was read) and 08:01: the witness
  page exports `ref-r1` (10 MB), `ref-head` (10 MB) and `ref-base` (9.0 MB), each a `git
  archive` of a ref's `src`, `demo` and build config with its pages built beside it (`ref-r1` and `ref-head`: the capsule's, the dock lane's, round 1's dock
  cells and the dock critic's round-2 page; `ref-base`: the capsule's and the dock lane's).
  `tools/runs/pages-r2.sh` rebuilds `ref-r1` and `ref-head`; `tools/build-pages.sh base=4a9f4a5`
  rebuilds `ref-base`.

Nothing this landing made waits on the permission check.
