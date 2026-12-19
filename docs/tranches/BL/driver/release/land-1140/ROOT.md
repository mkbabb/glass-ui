# What remains on disk (the 11.4.0 landing, part 1, build seat, round 3)

Everything below is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/`,
untracked in the main checkout and never staged. Nothing of this seat is in `/tmp` or the session
scratchpad. No server, browser or probe of this seat is left running: every film closed its
contexts, its browser and its server in `finally`.

## The records

- `LANDING.md`: every commit on release/11.4.0, its row, its witness and its state; round 2's
  three cures and round 3's one; the head's readings; the stacking notes for part 2 and for the
  dock redesign; the owner's open questions.
- `CHANGELOG-11.4.0.md`: the lanes' CHANGELOG lines as the rulings, this landing's fixes and
  rounds 2 and 3's cures correct them, for part 2.
- `SITES.md`: the lanes' SITES records as their rulings correct them, with rounds 2 and 3's
  notes, for part 2's letters.
- `critique.md`, `critique-r1/` and `critique-r2/`: the landing critic's rounds 1 and 2, as it
  left them.
- `readings/`: round 1's readings, as LANDING.md cites them. `readings/r2/`: round 2's.
  `readings/r3/`: round 3's (the cut slider's witness on round 2's head and on the cure, BM-5's
  every cell on the cure, the shadow-root file and the exits gate's part 4, the build, the type
  check, the demo and its eager graph, the unit suite, the pack, `verify:package`, the browser
  files, and the stack for part 2). `readings/am.log` gains round 3's two commits.
- `tools/`: every script and config this seat ran. Round 3's own are in `tools/r3/`
  (`make-tree.sh`, `head.sh`, `bm5.sh`, `lanes.sh`, `readout.mjs`, `part4.sh`, `am-land.sh`,
  `drop.sh`, and `fix-cut.msg`, commit 47's message). One change to round 1's: the critic's
  two fixtures, `slidercut` and `scrollcut`, are added to `tools/bm5/harness.ts`.
- `pkgs/`: `@mkbabb/keyframes.js` 6.6.1, `@mkbabb/value.js` 4.3.0 and `@mkbabb/fourier` 0.2.0,
  each checked against the lock's integrity line, unpacked under `pkgs/node_modules/@mkbabb/`.
  The trees resolve them by alias (`tools/aliases.mts`; the browser files by
  `tools/r2/vitest.browser.land.config.mts`) and the type check by an uncommitted `paths`
  overlay (`tools/overlay.sh`), since every tree's `node_modules` links to the main checkout's
  (keyframes.js 6.0.0, value.js 4.0.0, no fourier) and is never installed into.

## The trees

None is left: `trees/` is empty and removed. Each of round 3's trees went once its readings were
taken, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` (`tools/r3/drop.sh`):

| Tree | What it was | Gone (19 December) |
|---|---|---|
| `t/dist-demo` | the demo build, read by the eager graph and the unit suite's boot graph | 16:44, 3.7 MB |
| `harness-head`, `harness-land` | BM-5's page built from round 2's head and from the cure, with the critic's fixtures | 16:52, 2.3 MB |
| `vite-cache-exits` | the exits gate's private Vite cache | 16:52, 11 MB |
| `t` | the scratch tree: an archive of `330fe1b00` without `docs/` but for `ci.yml`'s eight files, with the two commits taken onto the branch (`land` at `aa99ade`) | 16:52, 38 MB |

Rounds 1 and 2's trees, and the critic's, were all gone before this round began (round 2's
ROOT, and the critic's round 2 note 3).

The worktree `/Users/mkbabb/Programming/.glass-release-1140` is the release's, not this seat's:
it holds release/11.4.0 at `fc7dbd380`, clean, for part 2.

**To read again.** `tools/r3/make-tree.sh <commit>` makes `trees/t` from `release/11.4.0`:
a `git archive` with `docs/` left out but for the eight docs files `ci.yml` checks out (the gate
roster's tests read them), its own git root on a branch `land` with tag `r2head`, `node_modules`
linked to the main checkout's and never installed into, and `/node_modules` in its
`.git/info/exclude`. Then `tools/build-bm5.sh <ref> <name>` for BM-5's page,
`tools/r3/bm5.sh <engine>`, `tools/r3/lanes.sh <engine>` and `tools/r3/head.sh build pack
typecheck demo eager vitest verify browser dropdemo`, each heavy run through `tools/seat.sh`,
WebKit's under `guarded --exclusive webkit`. The cure's red state is round 2's head,
`330fe1b00`; `tools/r3/bm5.sh` reads it as `harness-head` beside the cure's `harness-land`. The
lanes round 3 did not read again are read by round 2's scripts (`tools/r2/build-land.sh`,
`tools/r2/b13-trees.sh`, `tools/r2/head-lanes.sh`).
