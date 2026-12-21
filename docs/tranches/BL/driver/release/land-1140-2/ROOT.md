# What remains on disk (the 11.4.0 landing, part 2, build seat, rounds 1 and 2)

Everything below is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/`,
untracked in the main checkout and never staged. Nothing of this seat is in `/tmp` or the session
scratchpad. No server, browser or probe of this seat ran: the guard refused every heavy and
browser run (`readings/refused/`), so none is left running.

Round 2 (from 18:55) added five commits to release/11.4.0 (91 to 95; the branch is at
`aeff7b39b`, clean) and ran no heavy or browser run: `DISK-LOW` stayed set (58 GB free). Its
light readings are in `readings/r2/`; the critic's round-1 record is `critique.md` and
`critique-r1/`.

## The records

- `LANDING.md`: the 42 commits this round put on release/11.4.0 (49 to 90), part 1's item, each
  lane's rows and the one re-cut, each fix with its witness, the release work, the head's
  readings taken and owed, and the owner's questions.
- `SITES.md`: 11.4.0's letters, one per site, signed "Thanks, Mike".
- `texts/changelog-11.4.0.md` and `texts/migration-11.4.0.md`: the two sections as they stand on the head;
  `texts/owner-questions.md`: the questions section of LANDING.
- `readings/`: `am.log` and `am-rows.log` (each `git am`), `commit-map.txt`, `rows-vs-cure.txt`,
  `witness-units.txt` and the `unit-*.txt` runs, `typecheck-pre*.txt`, `glide-consumer-*.txt`,
  `commit-messages.txt`, `refused/` (the guard's refusal). The empty folders `bm5/`, `shape/`,
  `hint/`, `latch/`, `glide/`, `exits/` and `head/` are where the owed readings go.
- `tools/`: every script this seat wrote or adapted, each with its header. `make-tree.sh`,
  `base-blobs.sh`, `am-rows.py` with `rows/subjects.tsv`, `cure-tree.sh`, `am-land.sh`;
  `build-bm5.sh`, `build-harness.sh`, `builds.sh`, `battery.sh`, `head.sh`, `drop.sh`,
  `overlay.sh`; `bm5/` (BM-5's page with part 1's critic's fixtures, and the probes `clip.mjs`,
  `readout.mjs`, `probe.mjs`, `probe4.mjs`, `probe-land.mjs`), `shape/` (the corners harness with a
  `ctl2` line, `fixes.mjs`, `capture.mjs`), `hint/` (the lane's harness pages with the critic's
  `crit3.vue`, and the critic's `probe.mjs`), `latch/` (the lane's and the critic's pages, the
  critic's `attack3.mjs` and the lane's `witness.mjs`), `glide/` (the critic's witness pages and
  probe, and the site-style test), `exits/` (the private-cache wrappers with the 11.4.0 aliases,
  and `part4.sh`), the vite and vitest configs, `aliases.mts` (part 1's `pkgs/`, read-only),
  `serve.mjs`, `eager.mjs`, `pack-diff.mjs`.

## The trees

| Tree | What it is | Size |
|---|---|---|
| `trees/t` | the scratch tree (round 2 added the tags `fix-nowa-all`, `fix-bar-bound`, `fix-veil-leave`, `fix-flip-root`, `docs-glide-bound` and `r2-landed`, the branch's `aeff7b39b` outside `docs/`): a git archive of `fc7dbd380` without `docs/` but for `ci.yml`'s eight files and `docs/design/tunable-anim.md`, its own git root on branch `land` (whose tree is the branch's `df9374dc1` outside `docs/`), `node_modules` a link to the main checkout's, with v11.3.0's blobs of every file the four lanes touch written into its objects; its tags name each step (`base`, `cut-reach`, `cut-pace`, `shape-rows`, `fix-option`, `fix-field-name`, `fix-field-bound`, `fix-opaque-tween`, `hint-rows`, `fix-nolayout`, `fix-settle`, `latch-rows`, `fix-latch-focus`, `fix-latch-pointer`, `glide-rows`, `fix-glide-start`, `fix-glide-guard`, `version`, `migration`, `test-latch-pointer`, `docs-design`, `docs-changelog`) | about 35 MB |

`trees/anc` (the hints lane's three tabs files rebuilt for row 07's ancestor), `trees/stash-hint`
and `trees/vite-cache-consumer` (the site-style test's Vite cache) were deleted once used, each
logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` but `stash-hint` and `sw` (copies of a few files for a red run, a few kilobytes, removed
with `rm -r` in the step that used it). The scratch tree stays for the owed readings; once they are taken it goes,
with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (`tools/drop.sh`).

`trees/critic-r1`, `trees/critic-r1-patches` and `trees/critic-r1-readings` are the round-1
critic's (about 35 MB together); the permission check refused their removal to the critic, and
they are not this seat's to delete.

The worktree `/Users/mkbabb/Programming/.glass-release-1140` is the release's, not this seat's: it
holds release/11.4.0 at `aeff7b39b`, clean.

## To take the owed readings

Once `~/.claude/guard/DISK-LOW` clears, in this order, each through the guard, one heavy run at a
time, WebKit under `guarded --exclusive webkit`, queued early:

1. The pages: `guarded --timeout 60 -- tools/builds.sh bm5-base:base bm5-cut:cut-pace bm5-head:land
   shape-red:shape-rows shape-r1:docs-changelog shape-head:land hint-red:hint-rows hint-head:land latch-red:latch-rows
   latch-head:land glide-red:glide-rows glide-head:land`.
2. WebKit first: `guarded --exclusive webkit --timeout 90 -- tools/battery.sh webkit`; then
   Chromium: `guarded --timeout 90 -- tools/battery.sh chromium`.
3. The glide's heavy cell: `guarded --cpu-cores 0 -- node tools/glide/witness/probe.mjs chromium
   --states red,head --cells heavy --themes light,dark`, and the same in WebKit under
   `--exclusive webkit`.
4. The head: `tools/head.sh build typecheck demo eager vitest pack verify browser`, then
   `browser-webkit` under its own WebKit lock; `tools/exits/part4.sh chromium-phone
   chromium-desktop` inside one guarded browser run, and the WebKit pair under `--exclusive
   webkit`.
5. The captures: `guarded -- node tools/shape/capture.mjs --dist trees/shape-dist-head --out
   captures/head`.
6. Then the owed commits on the scratch tree, each read and taken onto the branch with
   `tools/am-land.sh r2-landed land aeff7b39b`: the boot graph's ceiling against the demo build,
   and the bundle ratchet by `npm pack` after the committed tree's build.

Round 2's cells ride the same runs: step 1 builds `shape-r1` (commit 90's tree) beside the
other two, each with the `flip` page, and step 2's corners battery reads `red,r1,head` with every
cell, `stadium`'s bars and `flip` included.
