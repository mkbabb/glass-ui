# BM-5 ROOT: what remains on disk (2026-12-15, round 3)

Everything below is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/`. Nothing of this lane is in the main checkout's tracked files, on any branch, in `/tmp`, or installed anywhere.

| Path | Size | What it is | Why it stays |
|---|---|---|---|
| `trees/v1130/` | 34 MB (`.git` 15 MB) | The lane tree: a `git archive` of v11.3.0 without `docs/`, its own git root, checked out on `cure3`. Branches: `base` (`609c81d`, the tag's files), `cure` (`2631a71`, round 1), `cure2` (`ff70a58`, round 2, read as the witness's `r2` page), `r2-dev` (`b47f8b5`), `r3-dev` (`f8b1363`, where round 3 was written; same tree as `cure3`) and `cure3` (`1c31f10`, round 3: rows 1 to 7 as 25 commits, round 3's change inside row 4 at `c5edc95`). `node_modules` is a symlink to the main checkout's; nothing was installed into it. No `dist/` was built | The patches are written from `cure3`'s commits (`witness/rows.sh`), and a further round continues from it. The permission check refuses `rm -rf` on lane trees |
| `trees/harness-base/` | 772 KB | The witness page built against `base` (2026-12-15, round 3's harness) | Read by both engines' runs |
| `trees/harness-r2/` | 780 KB | The witness page built against `cure2` (round 2) | The `r2` column: the critique's items read red on round 2 |
| `trees/harness-cure/` | 788 KB | The witness page built against `cure3` | Read by both engines' runs |
| `trees/harness-r1/` | 660 KB | Round 2's page of round 1's cure, read by no cell this round | Left for the same permission check; regenerable with `build-harness.sh cure r1` from round 2's harness |
| `witness/` | 1.4 MB | The probe, the page's source, the build config, the run scripts (`build-harness.sh`, `chromium-run.sh`, `webkit-run.sh`, `units-browser.sh`, `rows.sh`), `bytes.mjs`, `table.py`, `r2/` (round 2's fixes as they were split into rows), `r3/` (round 3's: the expanded view's section as written, the LANDING parts, and the pages, scripts and readings of three questions answered while building, with their outputs: `anchor.*` a popover anchored to its own parent in a scroller, a translated group, a contained card and a shadow root, `scroll*` the anchored track against a script-placed one through a compositor scroll, `tf.*` and `tf-*.out` the anchor against an ancestor's transform and its transition, `clip.*` the mask's paint area), and `results/` (round 3's readings in both engines, the browser-unit logs, the byte readings; `results/round-1/` and `results/round-2/` hold the earlier rounds') | The readings LANDING cites |
| `rows/`, `cure.patch` | 204 KB, 192 KB | One patch per row and the combined patch on v11.3.0 | The output |
| `CHANGELOG.md`, `LANDING.md`, `SITES.md`, `ROOT.md` | | The records | The output |
| `critique.md` | 22 KB | The critic's record, rounds 1 and 2 | The critic's, untouched |

This round:
- Built `trees/harness-r2/` (new) and rebuilt `trees/harness-base/` and `trees/harness-cure/` in place (vite empties its output folder; every page is regenerable from `build-harness.sh`).
- Moved round 2's readings to `witness/results/round-2/`.
- Deleted nine files of first readings this round took while building (`results/try-r3-*`), each superseded by the full runs; files, not trees, so no line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No tree was deleted.
- The building experiments ran from the session's scratch folder, which holds nothing the records need: their pages, scripts and readings were copied into `witness/r3/`.
- The browser unit run was refused once for low disk (the guard's DISK-LOW flag, 18:40 to 18:55); I waited in the foreground until the flag cleared and ran it once. No other run was refused.
- Stopped four runs of my own: an exploratory WebKit read and a first full WebKit run, each waiting for the WebKit lock (the second so the probe could write its rows as they come), and two runs waiting in the guard's heavy queue, which other sessions' long runs held (a scroll experiment and the page builds). Each ran again through the browser pool, as a quick run, or in two shorter WebKit runs.

The tree's commits are the lane's own: no commit, checkout, stash, reset or clean ran in `/Users/mkbabb/Programming/glass-ui` itself, and the main repository was read only with `git -C` (`rev-parse` of the tag's blobs). Consumers' repositories were read only with `git -C` (`git show`, `git grep`, `git log`, `git diff`) at the refs SITES.md names. Every `git checkout` and `cherry-pick` in the tree ran as `git -C` on its absolute path after checking that the path exists, in shells with `set -e`, and `rows.sh` checks the patches against a scratch index file that it removes on exit.

To remove the lane once its records are taken: `trees/` (37 MB in all), with a line per path in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
