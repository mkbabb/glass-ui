# What this lane leaves on disk

| Path | What it is | Keep or delete |
|---|---|---|
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `tools/` | `witness.mjs` and `page/`, its page; `tile-probe.mjs`, tile-minor's probe; `page.sh` builds a page and `pages.sh` all five, `ink.mjs` reads the perimeter's ink over every tone, `texts.py` cuts the two text files, `webkit.sh` runs them in WebKit; `gate.sh` and `build.sh` run the package's checks; `ahead.sh`, `onto.sh`, `resolve.py` and `cut.py` lay the lanes ahead and cut the patches; `census.py`, `refs.sh`, `at.sh` and `sites.py` read the sites; `bytes.mjs` and `basebytes.sh` read the bytes; `roster.sh` checks the removed names | keep |
| `readings/` | every reading LANDING names | keep |
| `captures/` | stills of the page in eight cells, on this lane alone and on the lanes ahead | delete at the lane's close |
| `trees/t` | the working tree, its own git: the root commit is the base, `master` the cure, `one` a spare name. `node_modules` is a link to 11.4.0's. Its `docs/` is part of the branch's, unpacked for the tests and not tracked | keep until the lane closes |
| `trees/a` | a second checkout of the same git: `ahead` is the three lanes ahead, `work` this lane on them | keep until the lane closes, and delete before `trees/t` |
| `trees/crit`, `trees/crit2`, `trees/crit2-out` | the two critics' checkouts of the cure and one's output; nothing in them is needed | delete at the lane's close |
| `trees/dist-*` | built witness pages, about 1 MB each; `dist-round1` is round 1's and `dist-round2` is round 2's, which the fade cells read red | delete at the lane's close; `tools/page.sh` builds them again |
| `trees/x` | copies of patches, two unpacked builds, the one-Button pages and a clean base the patches were tried on | delete at the lane's close |

Nothing was deleted, so `DELETED.tsv` has no line from this lane.
