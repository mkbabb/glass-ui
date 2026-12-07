# glass-ui 11.2.1, part two: the trees the landing leaves

Build seat, rounds 1 to 3, `claude-opus-5-5`.

## What stays

- **The release worktree**, `/Users/mkbabb/Programming/.glass-release-1121`, on `release/11.2.1`
  at `63f2dc716`. It is the branch the release is cut from, so it stays. Its working tree is
  clean. Its ignored `dist/` and `dist-demo/` are round 3's head reads' builds (of `63f2dc716`);
  the next build replaces them. `node_modules` is a link to the main checkout's.
- **The landing's logs**, `~/.dev-logs/glass-1121/land2/` (round 1), `~/.dev-logs/glass-1121/land2r2/`
  (round 2) and `~/.dev-logs/glass-1121/land2r3/` (round 3): the commit messages (`msg/`), the
  patches the branch took (`patches-final/`, 22; `patches/`, six; round 3's `patches/`, three), the
  head's reads (`head/`), the measures (`measure1/`, `bytes/`, `measure/`), the unit runs red and
  green (`b1-*`, `s2-*`, `b2-units`; round 3's under `units/`), the witness runs' logs, `runs.txt`
  (each round's timeline), `applycheck-stack.log` and `applycheck-0921.log` (round 3's checks of
  the three lanes still out) and the seat locks (`seat.lock`, empty files). They are logs, not
  trees.
- **The records, tools and readings** in this folder: LANDING, SITES, this file, `critique.md`
  and `critic/` (the critic's rounds 1 and 2), `tools/` (round 2's under `tools/r2/`, round 3's
  under `tools/r3/`; `tools/node_modules` and `tools/r3/node_modules` are links to the main
  checkout's) and `readings/` (round 2's under `readings/r2/`, round 3's under `readings/r3/`).

## The scratch tree

The first landing's scratch tree, `../land-1121/trees/stack`, carried all three rounds. It stays
for a person to remove with the first landing's trees (its ROOT says why the permission check
keeps them):
- Branch `land2r3` at `072e1c7`, checked out, its working tree clean: round 3's three commits
  over `land2r2` (`b29c09c`), with the release head's `src`, `tests`, `demo`, `package.json`,
  `CHANGELOG.md` and `.bundle-ratchet`. `land2r2` is round 2's series and `land2` round 1's;
  `land2-lane` the same series before the author reset, `land2-pre` the order tried first; tags
  `fission-top` and `fission-press` mark the capsule's rows and its press cure (in `land2-lane`'s
  history); `refs/remotes/cf/{r2,land-cure}` and `refs/remotes/dk/{r4,h1121}` are the two lanes'
  branches, fetched read-only from their own trees. The first landing's `stack` and `dry`
  branches and tags are unchanged.
- Its untracked and ignored files are the first landing's and other seats' (`slim*`, `w-src`,
  `tests-visual/…`, `.rel-vite.config.ts`; its ROOT lists them); this landing added none that
  remain. It added one line, `ref-*`, to the tree's `.git/info/exclude` (round 1).

## What this landing deleted

Each removed with `git -C <the scratch tree> clean -X -d -f -- <path>` (all excluded from its
git) after its readings were taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
- Round 1, at 05:52 and 05:53: the witness page exports `ref-head` (9.8 MB), `ref-base` (9.8 MB),
  `ref-fission` (9.0 MB) and `ref-v1120` (8.9 MB), and the scratch tree's `dist/` (5.2 MB) and
  `dist-demo/` (3.4 MB).
- The critic's round-1 tree, `trees/critic` in this folder (48 MB), is gone too (logged at 06:41),
  and its round-2 tree, `trees/critic2` (31 MB, logged at 08:34).
- Round 2, at 07:52: the scratch tree's `dist/` (5.2 MB) and `dist-demo/` (3.4 MB), built for the
  boot graph, the pack and the byte figures.
- Round 2, at 07:58 (`ref-base`, once both engines' base paint was read) and 08:01: the witness
  page exports `ref-r1` (10 MB), `ref-head` (10 MB) and `ref-base` (9.0 MB), each a `git
  archive` of a ref's `src`, `demo` and build config with its pages built beside it.
- Round 3, at 09:02: the scratch tree's `dist/` (5.2 MB) and `dist-demo/` (3.4 MB), built for the
  boot graph, the pack and the byte figures.
- Round 3, at 09:35: the witness page exports `ref-r2` (8.5 MB, `land2r2`) and `ref-head`
  (8.5 MB, `land2r3`), each with the critic's round-2 page built beside it as `lpage-dist`.
  `tools/r3/pages.sh r2=land2r2 head=land2r3` rebuilds them.

Nothing this landing made waits on the permission check.
