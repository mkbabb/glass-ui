# What remains on disk (the 11.4.1 landing, build seat, rounds 1 to 3)

Everything is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/`, untracked in the main checkout.

- `LANDING.md`, `SITES.md`: the records.
- `texts/`: the commits' messages.
- `tools/`: the scripts. `yield.sh` runs one guarded run that gives way when this seat's WebKit run starts; `leg.sh` runs a witness; `x-project.sh` and `wk-gate.sh` run the exits gate; `aba.sh` and `aba-cold.sh` compare against v11.4.0; `head.sh` takes the release's readings; `boot-rows.sh` reads the boot graph row by row; `vjs.sh` runs value.js's test.
  Round 2 added `mk-r2.sh` (its branches), `r2-cr.sh` and `r2-wk.sh` (its witnesses), `r2-rest.sh` (the head's readings and the gate) and `zz-r2.spec.ts` (the sweep). Round 3 added the `r3-*.sh` scripts, `mk-r3.sh` and `zz-r3.spec.ts`, for the same jobs.
- `readings/`: every log and report. `readings/gate1/` and `gate2/` are the gates of rounds 1 and 2, and `readings/first/` the gate part that failed once in it.

## Trees

The permission check refused `rm -rf` on the finished ones at about 22:42, so all of these are left for the owner. None holds a record, and `trees/` can go whole.

| Tree | Size | What |
| --- | --- | --- |
| `trees/base` | 31 MB | v11.4.0's archive without `docs/`, its own git root, with branches `v1140`, `base`, `row3`, `r2base`, `r2was`, `r2plant`, `r3base` and `r3was`. Its `node_modules` is a link to the 11.4.0 worktree's: remove the link, never follow it |
| `trees/c1`, `trees/c2` | 42 and 31 MB | the round 1 critic's trees; `node_modules` is only a link |
| `trees/vjs` | 83 MB | value.js at `b447e4304`. Most of its `node_modules` entries are links into `value.js/.worktrees/val431`: never follow them |
| `trees/glass-1131` | 7 MB | glass 11.3.1 from npm |
| `trees/vite-cache-head`, `trees/vite-cache-base` | 11 MB each | private Vite caches |
| `trees/cold-A1-1140`, `cold-A2-1140`, `cold-B1-head`, `cold-B2-head` | 11 to 12 MB each | the empty-cache comparison's caches |

Rounds 2 and 3 made no new tree. Nothing was deleted in any round, so `DELETED.tsv` has no line from this seat.

## The release worktree

`/Users/mkbabb/Programming/.glass-release-1141` is on `release/11.4.1`. Its ignored `dist/` and `dist-demo/` hold the last build. Its `node_modules` is still the link it came with, and nothing was installed into it. The untracked wrappers this seat put in it are removed.
