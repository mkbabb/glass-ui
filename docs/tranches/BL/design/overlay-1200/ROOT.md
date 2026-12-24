# What this lane leaves on disk

| path | what it is | keep or delete |
|---|---|---|
| `cure.patch`, `cure-on-1150.patch`, `cure-on-1150-names-scroll-corners.patch`, `cure-on-paths.patch`, `rows/`, `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | the deliverable | keep |
| `witness/`, `readings/` | the scripts that take the readings, and the readings. Round 3's are `r3-*`, `trace-*` and `contract-{r3,stack,stack2,stack3,onpaths}-chromium.json`; Round 2's are `r2-*`, `contract-cure-*` and `motion-cure-*`; the `over` and `overscroll` ones are round 1's | keep |
| `trees/w` | the one working tree, its own git. Branches: `master` (the cure over tag `base`), `rows` (the same, a commit a row), `b1150` and `o1150` (`release/11.5.0`, and the cure on it), `under` and `stack` (names-1200, scroll-1200 and corners-1200 on that, and the cure on them), `pathsbase` and `onpaths` (the same for paths-1200) | keep until the lane closes |
| `trees/out` | built witness pages, the lanes' patches as they were read, test logs | delete at the lane's close; `witness/lib.mjs` builds the pages again |
| `trees/py` | the scripts that lay the lanes down, settle where they meet and cut the rows | keep until the lane closes |

`trees/w/node_modules` is a link to 11.4.0's release checkout. Nothing was installed. The built
pages of earlier rounds and two patches the new ones replace were deleted, 34 MB, and logged.

No branch, site or main-checkout file outside this folder was written.
