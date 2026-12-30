# What this lane leaves on disk

| path | what it is | keep or delete |
|---|---|---|
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `witness/` | the Sheet's page and its cells: `sheet.mjs`, `round2.mjs` (round 1's faults), `round3.mjs` (round 2's faults), `round4.mjs` (round 3's faults), `c-*.mjs` and `k-attack*.mjs` (the critics' own cells, run on this tree). `r4last.sh`, `r4red.sh`, `r4wk.sh` and `r4owed.sh` ran round 4's readings; `stops.mjs` reads how each engine takes a change of stops, and `command.mjs` a Command in a Sheet. `import.sh` takes a commit of release/12.0.0 into the tree's git, `on12.sh` lays the lane on it and `after.sh` the three lanes behind. `r3all.sh`, `r3last.sh` and `r3wk.sh` ran round 3's readings; `wkprobe.mjs` reads two habits of WebKit's. `look.mjs` takes the stills. `rows.sh` cuts the rows, `ahead.sh` lays the lanes ahead, `layers.sh` paths-1200's cascade, `census.sh` and `sites.py` take the census and check the letters, `all.sh`, `rest.sh` and `wk.sh` run it all. `twice.mjs` and `tab.mjs` repeat the press and the Tab. | keep |
| `witness-overlay/` | row 0's cells (`tree.mjs`) and overlay-1200's contract run on this lane (`cure.sh`) | keep |
| `readings/` | every reading the record names. | keep |
| `trees/w` | the one working tree, about 42 MB, its own git. Tags `base1150`, `overlay` and `row0`; branches `master` (the cure; `r5` is a step of it), `round3` (round 3's cure), `rel12` (release/12.0.0 at `5d01bf65a` without docs), `on12` (the lane on it), `after12` (the lanes behind on that), `b-*` (four earlier commits of the branch, for the Command's cause), `ahead2` (on names-1200, scroll-1200, corners-1200 and overlay-1200), `ahead-base2` (those without it) and `layers` (paths-1200's cascade on `ahead2`). `ahead`, `ahead-base` and `row0b` are round 1's or steps; `pathsbase`, `onpaths`, `ahead-stack` and `ahead-paths` are trials that led nowhere | keep until the lane closes |
| `trees/out` | built witness pages and copies of the lanes' patches, 80 MB. The final pages are `on12`, `over12r` and `tree12r`; every other is superseded | delete at the lane's close; `witness/build.sh` builds the pages again |
| `trees/rel` | an archive of release/12.0.0 I took into the tree's git, 19 MB, no longer read | delete |
| `trees/c2`, `trees/c2out` | round 2's critic's tree and pages, 39 MB. That critic says both can go | delete |
| `trees/new` | the edit scripts of the first sitting, 128 KB, all applied | delete |

`trees/w/node_modules` is a link to 11.4.0's release checkout. Nothing was installed and no site was copied.
On 12-29 I deleted eleven superseded pages from `trees/out`, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. On 12-30 the
permission check refused two further removals inside `trees/` (`rel`, and the superseded pages in `out`), so those stand. The owner or the
landing can remove the rows marked delete, 138 MB.

No branch, site or main-checkout file outside this folder was written.
