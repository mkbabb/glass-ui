# The lane's tree and what remains

Build seat, rounds 1 to 3, claude-opus-5-5, 2026-12-16 (stamps from `date`, every one a
line in `logs/runs.log`).

## The one tree

`trees/t`, made once by `tools/tree.sh` at 00:49 and reused for every state, build and
run in all three rounds; `.gitignore` here keeps `trees/` out of the repository.

- **What it is.** A plain directory made its own git root: `git -C
  /Users/mkbabb/Programming/glass-ui archive v11.3.0 -- . ':(exclude)docs'`, extracted,
  one import commit in the tree's own git, tagged `v11.3.0` there, then branch `cure`
  (`logs/tree.log`). Its `src`, `tests` and `tests-visual` tree hashes equal v11.3.0's
  (`f4f316d1d`). The main checkout was read with `git -C`, `git show`, `git log` and
  `git archive` only; nothing in it was checked out, built, staged or committed.
- **`node_modules`** is a symlink to the main checkout's, never installed into.
- **State.** `.git/wcag-state` lists the patches applied over v11.3.0, in order;
  `tools/lib.sh`'s `state` reverses them and applies the next set, and every change is a
  line in `logs/runs.log`. The tree now stands at v11.3.0 plus `cure.patch` (round 2's,
  unchanged in round 3), unstaged (`git -C trees/t diff HEAD` is `cure.patch` byte for
  byte, read again at the end of round 3). By hand, always
  `git -C` on the checked path: in round 1, at 01:59, the dock row's first patch, which
  its lane had replaced, was reset file by file to v11.3.0; after each `--3way` check in
  both rounds, `reset -q` put the index back.
- **Excluded from its git** (`.git/info/exclude`): `/node_modules`, `/dist-*`, `/dist`,
  `/wcag.config.ts`, `/lib.config.ts`, `/test-results`, `/.cache`, `/playwright-report`,
  `/tests-visual/wcag`. Round 3's harness copies (`atlas-sheet.css`,
  `wedding-admin.css`) land in `/tests-visual/wcag` too.

## What remains

- `trees/t/dist`, 5.4 MB: the library build of the cure, made at 05:28 by `tools/pack.sh`
  through `tools/packs.sh` (the build of v11.3.0 went to the same place first and was
  overwritten). Its pack reading is taken (`logs/lib.*.pack.json`, `logs/lib.bytes.txt`).
  The permission check refused `rm -r` on its literal path at 05:38; it was not retried.
- `trees/t/dist-base`, `trees/t/dist-cure` and `trees/t/dist-mix`, 860 KB each: the
  harness builds of v11.3.0, of the cure, and of the dock's 03:18 row with the cure, last
  rebuilt at 06:54 by `tools/witness-r3-atlas.sh` with round 3's harness. Their readings
  are all taken. Round 1's removal was refused at 02:41; round 3's, by literal path, was
  refused at the end of its run and not retried (`logs/runs.log`).
- `trees/t/lib.config.ts`, `trees/t/wcag.config.ts` and `trees/t/tests-visual/wcag/`
  (4 files): the build configs and the harness copy, rewritten by each build.
- `trees/t` itself, about 30 MB (the source archive and its 11 MB git). The permission
  check refuses `rm -rf` on lane trees, so it stays for the next round or the release
  seat to reuse: `tools/lib.sh`'s `state` puts it at any stack of these patches.
- `trees/c1` is the critic's tree, not this seat's; it was not used or touched.

Every one of these is regenerable and safe to delete; `tools/builds.sh` and
`tools/packs.sh` rebuild them.

## Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`

- Round 1, 02:12:22, `trees/t/dist-cure2`, 824 KB: a comment-only rebuild,
  byte-identical to `dist-cure`, which ran outside the guard by mistake (logged in
  `logs/runs.log`).
- Round 2, 05:39:44, the cure's `npm pack` tarball, 1,204,616 B, in the session
  scratchpad, made to run glass's own ratchet check on a real pack; its reading is in
  `logs/ratchet-verify.txt`. The one lane-tree removal round 2 tried was refused
  (above).

## Runs

Every build, unit run, probe and server went through `~/.claude/guard/guarded`: builds,
packs and the whole unit suite heavy, single unit files and type checks `--light`,
Chromium runs in the browser pool, WebKit under `--exclusive webkit`. Servers were `vite
preview` on 127.0.0.1, stopped by `tools/cells.sh`'s and `tools/sweep.sh`'s traps. In
round 2 the first Chromium and WebKit witness runs, queued together, overlapped from
04:32 for about 12 minutes; both were stopped by this seat at 04:43 when a harness slot
was found to drop the Card's error line, and from 05:00 every run went one at a time.
In round 3 the apply checks, two builds (heavy) and four browser runs (two Chromium in
the browser pool, two WebKit under `--exclusive webkit`) went one at a time, each
`vite preview` stopped by `tools/cells.sh`'s trap; none was refused or stopped. No server
or browser of this lane is left running.
