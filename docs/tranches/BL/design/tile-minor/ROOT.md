# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `rows/`, `cure.patch`, `LANDING.md`, `CHANGELOG-MINOR.md`, `SITES.md` | the deliverable | keep |
| `readings/`, `tools/` | the readings and what makes them | keep |
| `captures/` | the owner's pictures; `*.png` is ignored by git | keep for the owner |
| `critic1/`, `critic2/` | the critics' scripts and readings | keep |
| `trees/t` | the one tree, with `dist/` from the cure's library build. Branch `lane` is the cure, tag `v0` the base, branch `stack` the cure on the lanes ahead | delete at the lane's close |
| `trees/site` | the copy of value.js that ran its own specs, 434M | deleted 20:04 and logged; `tools/site.sh setup` makes it again |
| `trees/dist-*` | the built witness pages | deleted; `tools/build.sh` makes them again |

Nothing was written to the main checkout outside this folder, to a branch, or to a site.
