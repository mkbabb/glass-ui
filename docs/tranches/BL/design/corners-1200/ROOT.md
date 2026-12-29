# What remains on disk

About 310 MB in `trees/`. Nothing was deleted: the permission check refused a clean-up in round 1, so none was tried again, and `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line from this lane.

| Path | What | Needed |
|---|---|---|
| `trees/t` | its own git root, on `master`, clean. `node_modules` is a link to `.glass-release-1140/node_modules` | until the lane closes |
| `trees/dist-ahead-9`, `dist-ahead-8`, `dist-cure-8`, `dist-on1150-8`, `dist-round2`, `dist-round1`, `dist-base-2` | the demos the witness read last | to run the witness again |
| `trees/lib-ahead-9`, `lib-ahead-6-alone`, `lib-cure-8`, `lib-on1150-8`, `lib-base` | the library builds `tools/dist.py` read last | to run it again |
| the other `trees/dist-*` and `trees/lib-*`, `trees/reads-aTAKJS`, `trees/vt.json` | earlier builds and reads | no |
| `trees/c1` | the critic's tree | no |
| `readings/tracker/`, `readings/kept/` | the wedding tracker's 401 page; two files moved out of a check branch | no |

Branches in `trees/t`: `base`, `master` (this lane), `ahead9` and `onahead9` (the newest lanes ahead, and this lane on them), `r1150d` and `on1150d` (11.5.0 at `222fe6487`, and this lane on it), `overlay`. The rest are earlier steps and checks.

`tools/sci-remove.sh` reads sci's worktree `.u-build/grades-sci` and writes its cache outside it.

Outside this folder, vitest and vite may have written caches under `.glass-release-1140/node_modules/.vite*`, through the link. No commit, branch or file was changed in the main checkout, and no process is left running.
