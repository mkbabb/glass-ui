# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `cure.patch`, `cure-on-ahead.patch`, `rows/`, `LANDING.md`, `CHANGELOG-SECTION.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `witness/valuejs-ink.patch` | goes out with value.js's letter; `witness/vj-letter.py` makes it | keep |
| `readings/`, `captures/` | the readings, and the owner's pictures | keep |
| `witness/*.mjs`, `*.py`, `*.sh`, `app/` | the witnesses, the cutter (`cut.sh`) and the scripts that build the lanes ahead (`rel.sh`, `onahead.sh`, `layer.py`, `settle.py`), the builds (`builds.sh`, `label.sh`), the docs the tests read (`docs.sh`) and round 4's runs (`chain4.sh`, `wk-r4.sh`) | keep |
| `witness/builds/`, `witness/demo/` | the witness page and the demo of the base, the cure and the lanes ahead | delete when the lane closes |
| `witness/lens-cure/`, `witness/lens-ahead/` | the lens finder over those demos, by link | delete when the lane closes |
| `trees/t` | the one working tree, its own git root. `master` is the ten rows, `onahead` the same change on the lanes ahead, `rel` is `release/12.0.0` at `3f849818a`, `ahead` that with sheets-1200's 10:39 cut on it. `round3` is round 3's ten rows. The other branches are round 2's. It holds `dist`, `dist-demo` and a few docs from the base that the tests read | keep until the lane closes |

No copy of a site or of `node_modules` was made: the tree links to `.glass-release-1140/node_modules`. The few site files the letters were tried on were in the session's scratch folder and are deleted, with round 1's row scripts, its red build and its finder links. The deletions are in `DELETED.tsv`.
