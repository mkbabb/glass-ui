# What remains on disk (rows-1140, build round 3)

Written 2026-12-15 by the build seat (claude-opus-5-5), round 3, the run's last build round.
Everything is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rows-1140/`.
`trees/` is gitignored (`design/.gitignore`); the records are untracked, unstaged and
uncommitted.

## The records

- `LANDING.md`: round 3's cures of round 2's critic items (and round 2's of round 1's), the
  rows, witnesses, bytes, stacking, every row's owner, and the owner's questions with
  defaults.
- `CHANGELOG-11.4.0.md`: a line per row for 11.4.0's section.
- `SITES.md`: each consumer read at its ref, and a note per site that sees a change; the
  invitation read at the line it serves.
- `rows/`: one patch per row against v11.3.0 (F-13, F-16, F-17, 205, LF-20, LF-27, LF-35,
  G9, G7, F-89). Round 3 rewrote `F-17.patch` and `G7.patch`. `cure.patch`: all of them,
  against v11.3.0.
- `critique.md`, `critique-r1/`, `critique-r2/`: the critics', left as they were.
- `readings/`:
  - Round 3: `{red,r2,green}-2f.chromium.json` (the second-finger cells and `reverse`),
    `{red,r2,green}-swap2.chromium.json` (the two-node swap), `{red,green}-r3.chromium.json`
    (every cell of `witness.mjs`), `{red,green}-sizes.chromium.json` (the ToggleGroup item
    under a touch pointer), and the same names in `.webkit.json` (`reverse` is Chromium's
    only); `film3-*.log`, `film3b-chromium.log`, `build-r3b.log` (a queued heavy build,
    stopped before it ran and rerun in the browser pool), `bytes-r3.txt`,
    `vue-tsc-cure-r3.txt`, `vitest-scoped-cure-r3.txt`.
  - Round 2's and round 1's, unchanged (`*-r2.*`, `red.*`, `green.*`, `*-lift.*`,
    `*-toggle.*`, `final.*`, `pad-*`, `r1-swap.*`, the summaries and logs). Their `dist`
    fields name builds since replaced.
- `tools/`: `build.sh` (builds the one tree at a ref with the harness pages), `film.sh`,
  `film2.sh` (rounds 1 and 2), `film3.sh` and `film3b.sh` (round 3), `witness.mjs` (cells
  `dip`, `moving`, `lift`, `card`, `format`, `toggle`, `glyph`, `coarse`, `select`, `swap`;
  round 3 gave its WebKit touch events identifiers and changed fingers), `witness3.mjs`
  (round 3: `thumb`, `thumb2` and `reverse`, the round 2 critic's, and `swap2` and `sizes`),
  `judge.mjs`, `bytes.mjs`, and `harness/` (the restored study harness entry, its field
  stylesheet, the carousel study's three mounts with `data-moving`, `swap=1` and `swap=2` on
  the hero, and this lane's five pages).

## The tree

| path | what | size | why kept |
| --- | --- | --- | --- |
| `trees/t` | v11.3.0 without `docs/`, its own git root; `node_modules` a link to the main checkout's (never installed into). Branches: `master` (the tag), one per row (`f13`, `f16`, `f17`, `r205`, `lf27`, `lf20`, `lf35`, `f38` for F-89, `g9`, `g7`), `cure-r1` and `cure-r2` (rounds 1 and 2), and `cure` (round 3's, checked out). `demo/__anim/` holds the harness copy (excluded in `.git/info/exclude`) | 31 MB | the permission check refuses `rm -rf` on a lane tree, so the lane made one and reuses it; a follow-on run of this lane builds on its branches |

Deleted this round, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: the scratch
archives for the apply check, the byte measure and the stacking read; round 2's builds and
round 3's first builds, replaced in place by `tools/build.sh`; and round 3's last builds
(`trees/dist-red`, `dist-r2`, `dist-green`, 18:33), once both engines' films were read.
`tools/build.sh master red`, `tools/build.sh cure-r2 r2` and `tools/build.sh cure green`
make them again.

No server is left running: each film served its tree from its own process and closed it,
and every browser and context closed in `finally`.

## To pick up

- The rows LANDING marks follow-on build on `trees/t`, each on its own branch from
  `master` first, then into `cure`.
- To film again: `~/.claude/guard/guarded --timeout 60 -- tools/film3.sh chromium build`,
  then `~/.claude/guard/guarded --timeout 30 -- tools/film3b.sh chromium`, then the same
  two under `--exclusive webkit` with `webkit`.
- When the lane closes, `trees/` can go whole (about 31 MB).
