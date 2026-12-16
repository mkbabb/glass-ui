# What this lane leaves on disk

Everything durable is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/`. Nothing was written to the main checkout, a branch of it or a site. The session scratchpad (`/private/tmp/claude-504/s/988127592248/scratchpad/`) holds this lane's throwaway files only: round 1's four scratch git indexes, a README copy, two trial exports of row 12, a copy of the patch, the old cure hash and a provisional WebKit judgment, round 2's copy of the WCAG lane's 05:30:11 patch (`wcag-0530.patch`), round 3's copy of round 2's `rows/` and `cure.patch` (`r2-rows/`, to diff against) and three draft judgments (`s1.md`, `s2.md`, `c1.md`), all superseded by the record. Round 2 read the wedding tracker's deployed stylesheet into `scratchpad/tracker-css/` and deleted it once its letter was written (logged).

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `rows/`, `cure.patch` | 270 KB | the deliverable | keep |
| `LANDING.md`, `CHANGELOG-11.4.0.md`, `MIGRATION-11.4.0.md`, `SITES.md`, `ROOT.md` | 60 KB | the record | keep |
| `critique.md` | 16 KB | the critic's rounds | keep |
| `readings/` | about 31 MB | every reading the record cites: round 1's, round 2's (`r2-*`, `gate-r2/`, `bytes-r2.md`) and round 3's (`r3-*`, `gate-r3/`, `bytes-r3.md`, `r3-sites.md`, `round-r3.log`); the unit JSON is the bulk | keep while the round is critiqued |
| `captures/` | 4.4 MB | the owner's pictures: 12 pages, 390 and 1440, light and dark; `v11.3.0/` from round 1, `cure/` retaken from round 3's build at 07:03 | keep for the owner |
| `tools/` | 160 KB | the scripts, the harness and the build configs | keep |
| `pkgs/node_modules/@mkbabb/` | 1.1 MB | keyframes.js 6.6.1 and value.js 4.3.0, copied from BM-3's `pkgs/` for stack builds | keep while the tree is |
| `trees/t` | 35 MB | the lane's one tree, its own git root, `node_modules` a link. Branches: `master` (v11.3.0), `stack`, `cure3` (round 3, the cure `rows/` and `cure.patch` hold), `cure3-r3a` (round 3's first cure, 06:32, the readings' build), `cure` (round 2), `round1-cure`, `gate` (round 1's), `gate2` and `gate3` (round 2's, on the WCAG lane's 04:24:45 and 05:30:11 patches), `gate4` and `gate5` (round 3's, on the 05:30:11 patch, with the 06:32 and 07:15 `cure.patch`); checked out at `cure3` | keep for the critique round, delete at the lane's close (`rows/` and `cure.patch` rebuild `cure` from `stack`) |
| `trees/dist-base`, `dist-cure`, `dist-r1`, `dist-gate`, `dist-gate3`; round 3's `dist-base`, `dist-cure3`, `dist-gate4`, `dist-cure3b` | 3.6 to 3.7 MB each | demo builds with the harness pages | round 1's and round 2's deleted after their readings, each logged; round 3's four remain (14.7 MB together): the permission check refused their removal at 07:25, so they are left for the lane's close, after their readings; `tools/build.sh <ref> <label>` rebuilds one |

Deletions are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
