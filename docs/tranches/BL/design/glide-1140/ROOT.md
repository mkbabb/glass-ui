# What this lane leaves on disk

Everything durable is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/`. Nothing was written to the main checkout, a branch of it or a site. Read at the end of round 3, 2026-12-16.

This lane's throwaway files in the shared session scratchpad (`/private/tmp/claude-504/s/988127592248/scratchpad/`):
- round 1's models of the glide (`sim.py` to `sim4.py`), an early travel block (`new-travel.ts`), the frame dump `f60-120.txt` (its numbers are in `readings/history.md`), `dump.mjs`, and the failure lists `fails-stack.txt` and `fails-cure.txt`;
- round 2's unit runner draft `units.sh` (now `tools/units-r2.sh`), the row's message `r13-msg.txt`, `Slider-r13.vue`, and the failure lists `*.txt.fails`;
- round 3's folder `glide-r3/`:
  - the model `sim.py`, `cells.py` and `variants.py`, kept as `tools/model/`;
  - the critic's cadence cells `cadence.mjs`, now in `tools/witness/glide.mjs`;
  - the unit cases `cases.ts`, now in `pace.test.ts`;
  - round 2's `glide.r2.mjs`, kept for its diff;
  - the row's message `msg.txt`, now the header of `rows/01-r-13.patch`;
  - the jitter model of the real-time uneven drag and the rule comparisons that chose the interval (`jitter.py`, `js2cells.py`, `matrix.py`, `matrix2.py`, `lag.py`); `tools/model/jitter.py` keeps the model;
  - `added.txt`, the patch's added lines, linted.

The record supersedes them.

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `rows/01-r-13.patch`, `cure.patch` | 64 KB | the deliverable | keep |
| `LANDING.md`, `CHANGELOG-11.4.0.md`, `SITES.md`, `ROOT.md` | 72 KB | the record | keep |
| `readings/` | 8.8 MB | every reading the record cites: round 1's unprefixed; round 2's `r2-*`, `r3-*` and `r4-*`; round 3's `r5-*` (its first form) and `r6-*` (the row) | keep while the round is critiqued |
| `tools/` | 384 KB | the scripts. They cover: the stack and its re-apply on the corners lane (`stack.sh`, `shape.sh`); the export; the unit and type runs (`unit.sh`, `units-r2.sh`, `units-r5.sh`, `units-r6.sh`, `typecheck.sh`); the site reads; the byte measure; the run chains (`runs-*.sh`, with the seat lock `seat.sh`); the tables (`table.py`, `table5.py`, `probetable.py`, `bm5table.py`); this lane's seeking witness and real-time probe (`witness/`); BM-5's witness pointed at this tree (`bm5/`); and the glide model and its jittered clock (`model/`) | keep |
| `pkgs/node_modules/@mkbabb/` | 1.1 MB | keyframes.js 6.6.1 and value.js 4.3.0, copied from the hints lane's `pkgs/` for the stack's tests and type checks | keep while the tree is |
| `trees/t` | 34 MB | The lane's one tree: its own git root, with `node_modules` a link. The archive is `cbe5d80`, and the stack is `stack` (`61ffb65`, also `master`), with tag `bm5`. The row is `r13` (`31228a0`); round 2's row is tag `r13-round2` (`04547e0`). Working branches: `cure4` (`ab864e7`, the row's tree; the pages were built at `fe4adc5`, which differs only in a comment and a test title; its first form is `48a7856`), `cure3` (`d9e2293`), `cure2` (`4b06e3f`) and `cure` (`777e667`). Shape branches: `shape4` (`97fc4e5`, on tag `shape4-base`, `6279489`), `shape3` (`ca088af`), `shape2` (`38d966e`) and `shape` (`ae39e2f`). The tree is checked out on `cure4` | delete at the lane's close; `rows/` and `cure.patch` rebuild `r13` from `stack` |
| `trees/harness-stack`, `-cure4`, `-shape4` (664 to 672 KB each) | 2.0 MB | the glide witness and real-time pages for round 3's gate; `-cure4` and `-shape4` were built again over the first form's pages for the row | delete at the lane's close; `tools/witness/build.sh <ref> <label>` rebuilds one |
| `trees/harness-bm5cure4`, `-bm5shape4` (1.1 MB each) | 2.2 MB | BM-5's witness pages for round 3's gate, built the same way | delete at the lane's close; `tools/bm5/build.sh <ref> <label>` rebuilds one |
| `trees/harness-cure3`, `-shape3`, `-bm5stack`, `-bm5cure3`, `-bm5shape3` | 4.7 MB | round 2's final pages, whose readings are taken (`r4-*`, and the stack's `r3-*`) | delete now |
| `trees/c1`, `trees/harness-c1stack`, `-c1cure`; `critic-r1/` | 34 MB | round 1's critic's tree, pages, scripts and readings | the critic's to keep or delete |
| `trees/c2`, `trees/harness-c2stack`, `-c2cure`, `-c2shapecure`; `critic-r2/` | 35 MB | round 2's critic's tree, pages, scripts and readings | the critic's to keep or delete |

**Deletions.** At about 09:05 the permission check refused `rm -r` on `trees/harness-cure3`, a page whose readings were all taken. As the brief says it would, it refuses these lane trees, so I did not try the others. Round 2's other four pages, whose readings were taken (`harness-cure2`, `-shape2`, `-bm5cure2`, `-bm5shape2`), were renamed to round 3's names and rebuilt over by its builds at 09:06. Each is logged as a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. At 09:32 the row's builds wrote over the first form's four pages in place (`harness-cure4`, `-shape4`, `-bm5cure4`, `-bm5shape4`), whose readings (`r5-*`) were taken; four lines at 10:17:47 log them. Nothing else was deleted this round. The pages marked "delete now" above, and every lane tree at the lane's close, are for the owner or the lane's close to remove.
