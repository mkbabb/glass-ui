# What this lane leaves on disk

| path | what it is | keep or delete |
|---|---|---|
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `witness/` | the Sheet's page and its cells: `sheet.mjs`, `round2.mjs` (round 1's faults), `round3.mjs` (round 2's faults), `c-*.mjs` and `k-attack*.mjs` (the two critics' own cells, run on this tree). `r3all.sh`, `r3last.sh` and `r3wk.sh` ran round 3's readings; `wkprobe.mjs` reads two habits of WebKit's. `look.mjs` takes the stills. `rows.sh` cuts the rows, `ahead.sh` lays the lanes ahead, `layers.sh` paths-1200's cascade, `census.sh` and `sites.py` take the census and check the letters, `all.sh`, `rest.sh` and `wk.sh` run it all. `twice.mjs` and `tab.mjs` repeat the press and the Tab. | keep |
| `witness-overlay/` | row 0's cells (`tree.mjs`) and overlay-1200's contract run on this lane (`cure.sh`) | keep |
| `readings/` | every reading the record names. | keep |
| `trees/w` | the one working tree, about 42 MB, its own git. Tags `base1150`, `overlay` and `row0`; branches `master` (the cure), `ahead2` (on names-1200, scroll-1200, corners-1200 and overlay-1200), `ahead-base2` (those without it) and `layers` (paths-1200's cascade on `ahead2`). `ahead`, `ahead-base` and `row0b` are round 1's or steps; `pathsbase`, `onpaths`, `ahead-stack` and `ahead-paths` are trials that led nowhere | keep until the lane closes |
| `trees/out` | built witness pages and copies of the lanes' patches, 60 MB | delete at the lane's close; `witness/build.sh` builds the pages again |
| `trees/new` | the edit scripts of the first sitting, 128 KB, all applied | delete |

`trees/w/node_modules` is a link to 11.4.0's release checkout. Nothing was installed and no site was copied.
The permission check refused a removal inside `trees/`, so nothing here was deleted; the owner or the
landing can remove the rows marked delete.

No branch, site or main-checkout file outside this folder was written.
