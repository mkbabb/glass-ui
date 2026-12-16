# What this lane leaves on disk

Everything durable is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/`. Nothing was written to the main checkout, a branch of it or a site. The scratch files the rounds made were removed when their step ended: a git index for each rows check (round 3's in the session scratchpad), the unit comparison's failure lists, a copy of `useStripOverflow.ts` held while its plants ran (rounds 2 and 3 restored it with `git -C trees/t checkout --`), round 2's smoke readings of the `versus.mjs` cells, and round 3's first unit reading of the reader's file before its last case (`unit-r3-wip.txt`).

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `rows/`, `cure.patch` | 84 KB and 67 KB | the deliverable | keep |
| `LANDING.md`, `CHANGELOG-11.4.0.md`, `SITES.md`, `ROOT.md` | about 68 KB | the record | keep |
| `critique.md`, `critique-r1/`, `critique-r2/` | 26 KB, 116 KB and 152 KB | the critic's rounds 1 and 2, with their readings and tools, the critic's to keep or remove | not this seat's |
| `readings/` | 5.8 MB | every reading the record cites; the round-1 unit JSON is the bulk | keep while round 3 is critiqued |
| `tools/` | 270 KB | the scripts (round 3 adds `r3.mjs`, `round3.sh`, `unit-r3.sh`, `r3sum.py`, `xprobe.mjs`, `xprobe-turn.mjs` and the probe pages in `xprobe/`), the harness pages (`tools/harness/`, round 3 adds `pages/flip.vue` and the `-css` sections of `pages/dir.vue`) and the build configs | keep |
| `pkgs/` | 1.1 MB | keyframes.js 6.6.1 and value.js 4.3.0, copied from BM-3's `pkgs/` for stack builds | keep while the tree is |
| `trees/t` | 34 MB | the lane's one tree, its own git root, `node_modules` a link. Branches: `master` (v11.3.0), `stack`, `cure` (round 3, the eight rows), `cure-r2` and `cure-r1` (the earlier rounds' cures, read red by the round after), `shape-r2a`, `gate-r2a`, `shape-r2b`, `gate-r2b`, `shape-r3`, `gate-r3`, `shape-r3b`, `gate-r3b`, `shape-r3c`, `gate-r3c` (each corners patch as read, and this lane on it), `gate` (round 1's gate), the no-cover plants of each round (`plant-nocover`, `plant-nocover2`, `plant-nocover3`) and round 1's other plants (`plant-nobridge`, `plant-noplace`, `plant-masktrack`). Checked out at `cure` and clean (a build copies the harness to `demo/__hint` and wraps `demo/main.ts`, and puts both back; `.git/info/exclude` lists what it writes) | keep for the critique round, delete at the lane's close (`rows/` and `cure.patch` rebuild `cure` from `stack`) |
| `trees/dist-*` | 3.5 MB each | demo builds | none left. Rounds 1 and 2 deleted theirs after their readings; round 3's seven (`dist-base`, `dist-stack`, `dist-cure`, `dist-cure-r2`, `dist-gate`, `dist-shape`, `dist-plant-nocover`) were deleted at 09:04, after their Chromium and WebKit readings |

Each deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `tools/build.sh <ref> <label>` rebuilds any build.
