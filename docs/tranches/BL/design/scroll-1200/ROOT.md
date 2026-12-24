# What this lane leaves on disk

Everything is in this folder. Nothing was written to the main checkout, to a branch of it, or to a site. No commit was made outside `trees/t`, and nothing was staged.

| Path | Size | What it is | Keep or delete |
|---|---|---|---|
| `cure.patch`, `rows/`, `docs.patch` | 420 KB | the deliverable | keep |
| `LANDING.md`, `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md` | 40 KB | the record | keep |
| `readings/` | 4.7 MB | every reading LANDING cites | keep through the review |
| `tools/` | 108 KB | the witness, the harness pages and the scripts; `critic/` holds the critic's probes | keep |
| `trees/t` | 42 MB | the one tree, its own git root on v11.4.0, `node_modules` a link. Branches `base`, `cure` and `rows`; `ahead` is names-1200 on its base and `onto` this patch over it, `paths` and `onpaths` the same for paths-1200 | keep for the next round |
| `trees/t/dist` | 5.5 MB | the library build | delete |
| `trees/dist-base`, `trees/dist-cure`, `trees/dist-onto`, `trees/dist-onpaths` | 3.6 MB each | the demo builds the witness reads | delete once the review has read them |

In rounds 2 and 3 `tools/build.sh` replaced `trees/dist-cure` in place. Round 3 added `trees/dist-onto` and `trees/dist-onpaths`, and no other tree.

The first three builds were to go once their readings were taken. The permission check refused each `rm`, so they stand and need a person to remove them. No line was added to `DELETED.tsv`, since none of them was deleted. `tools/build.sh` rebuilds the demo builds.

The critic's round 2 left `trees/critic` (31 MB, a plain archive of v11.4.0 with its own git root, `node_modules` a link). Its readings are taken and the permission check refused the `rm`, so a person removes it. `tools/critic-r2/probe.mjs` and `readings/critic-*.json` are the round's own and stay with the record.
