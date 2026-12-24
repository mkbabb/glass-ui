# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `rows/`, `cure.patch`, `cure-on-lanes.patch`, `LANDING.md`, `CHANGELOG-MINOR.md`, `SITES.md` | the deliverable | keep |
| `readings/`, `captures/`, `witness/`, `tools/` | the readings, the pairs, and the scripts that take them | keep |
| `trees/tree` (49M) | the one working tree: 11.4.0 without `docs/`. Branches `base`, `cure`, `lanes` and `on-lanes` | keep until the lane closes |
| `trees/pkg-*`, `trees/demo-*`, `trees/w-*` (33M) | the library, the demo and the witness site, built from `base`, `cure` and `on-lanes`. `tools/build.sh` and `witness/build.sh` make them again | delete at the lane's close |
| `trees/a11yw` | a copy of a11y-minor's witnesses and their page, on this lane's build; `tools/a11y.sh` reads it | delete at the lane's close |
| `trees/critic1` | the critic's tree, packages and pages from round 1. Round 2 added `a11yw/trees/mine`, a link, and `a11yw/trees/out-on-lanes`, one page | delete at the lane's close |
| `trees/node_modules`, `witness/node_modules` | links to 11.4.0's | delete at the lane's close |

The permission check refuses `rm -rf` on lane trees, so they stand until the lane closes. No branch, site or main-checkout file outside this folder was written.
