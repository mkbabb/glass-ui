# What this lane leaves on disk

| Path | What it is | Keep or delete |
| --- | --- | --- |
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `readings/`, `captures/` | the readings; those of round 2 have `r2` or `cure2` in their names, and of round 3 `r3` or `cure3` to `cure5`. `critic-r1/` and `critic-r2/` are the critic's | keep |
| `witness/*.mjs`, `*.sh`, `census.py`, `split.py`, `onbase.py`, `folds.py`, `letters.py`, `app/`, `routes.txt`, `critic-r1/`, `critic-r2/` | the witnesses, the splitter, the cutter and the census | keep |
| `witness/e3.py` to `e18.py`, `ed.py`, `__pycache__` | round 1's one-time edit scripts, in the tree's history | delete |
| `readings/unit-1.log` to `unit-4.log`, `unit-gates.log`, `parts-try.log`, `parts-cure-chromium-try.json`, `.q*`, `.ch` | runs since replaced | delete |
| `witness/demo/{base,r2,r3-old,r3}`, `witness/builds/{ahead2,r1,cure2,cure3-old,cure3,cure4,cure5}` | the built demo and the witness page: 22 MB. `demo/r3` and `builds/cure5` are the final ones | delete when the lane closes |
| `trees/t` | the one tree, its own git root, about 56 MB. `rel` is `release/12.0.0` at `3f849818a`; `sheets2` and `ahead2` lay sheets-1200's 14:16 cut and material-1200's 12:06 on it; `work` is this lane on that, and `rows2` the same tree a commit a row; `base2` is `cure.patch` on the base; `head5` is the branch at `5d01bf65a`. `sheets`, `ahead`, `rows`, `cure` and `cure-rel` are round 1's. `work` is checked out | keep until the lane closes |

`node_modules` in the tree is a link to `.glass-release-1140/node_modules`; nothing was installed there. No site was copied.

Round 1's built pages (5 MB) were deleted in round 2 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. In round 1 the permission check stopped an `rm` over the edit scripts and old logs, so those still stand.

In round 3 the project's own deny rule stopped an `rm` over the superseded builds, so they stand, and nothing was deleted another way. `trees/t/dist` and `trees/t/dist-demo` are the last library and demo builds.
