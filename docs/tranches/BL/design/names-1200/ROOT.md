# What this lane leaves on disk

Everything is in this folder. Nothing was written to the main checkout, to a branch of it, or to a site. The only commits are inside `trees/t`, and nothing was staged anywhere else.

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `cure.patch`, `cure-on-paths.patch`, `cure-on-1150.patch`, `migration-table.patch`, `rows/` | 1.3 MB | the deliverable | keep |
| `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | 60 KB | the record | keep |
| `readings/` | 1.5 MB | every reading LANDING cites; the dot files are run logs and the metric reference pictures | keep through the review |
| `tools/` | 90 KB | the witness, its pages, the edit scripts and the build scripts | keep |
| `trees/t` | 45 MB | the one tree, its own git root, `node_modules` a link to `.glass-release-1140`'s. Tags `base`, `base1150`, `basepaths` and `round1` and `round2` (those rounds' cures), branches `cure`, `m1150` and `onpaths` | keep for the next round |
| `trees/t/dist` | 6 MB | the library build | delete after the review |
| `trees/dist-base`, `trees/dist-cure`, `trees/dist-cure-paths` | 4 MB each | the demo builds the witness reads, built again in round 3; each holds the tree it was built from in `tree.txt` | delete after the review |
| `trees/dist-cure-r1` | 4 MB | round 1's demo build, its readings taken | delete |

No tree or build was deleted, so `DELETED.tsv` has no line from this lane. `tools/build.sh` and `tools/lib.sh` rebuild the five builds in under two minutes. No server, browser or waiting script was left running.

`trees/critic` (25 MB) is the critic's. The copies of fourier's two style blocks under `tools/harness/common/fourier/` are the witness's, and no site was written to.
