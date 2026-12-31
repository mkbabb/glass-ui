# What this lane leaves on disk

| Path | What it is | Keep or delete |
| --- | --- | --- |
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `tools/` | the witness and its page, the stack (`ahead.sh`, `onto.sh`, `resolve.py`, `tile-on-restraint.py`, `cut.py`), the census, bytes, and the probes: `ro.mjs` for loop errors, `plate.mjs` for a rung's fill on two trees, `crawl.mjs` for the demo's plates. `r3e.sh`, `scroll.mjs`, `scroller.mjs` and `units.sh` are round 3's last readings; `gate4.sh` and `wk3.sh` were withdrawn at the pause and `r3e.sh` took their place | keep |
| `readings/` | every reading LANDING names | keep |
| `shots/` | stills of the page, 10 MB | delete at the lane's close |
| `trees/t` | the working tree, its own git: the root commit is the base and the head the cure. `node_modules` is a link to 11.4.0's | keep until the lane closes |
| `trees/a` | a second checkout of the same git: `ahead` is the four lanes ahead, `work` this lane on them | keep until the lane closes, and delete before `trees/t` |
| `trees/critic1`, `trees/critic1-x`, `trees/critic1-dist-*` | the critic's, 62 MB | delete at the lane's close |
| `trees/dist-*`, `trees/demo-base`, `trees/x` | built pages, the base's demo, two unpacked builds and scratch | delete at the lane's close: nothing needs them |

About 198MB in all on 31 December. `tools/final.sh` holds an `rm -rf` and was not run in round 2; `gate2.sh` and `gate3.sh` took its place and remove nothing. The delete of `trees/x` and `trees/demo-base` was refused by the permission check on 12-30 at 05:00 and not tried another way, so `DELETED.tsv` has no line from this lane.
