# BM-1, build round 3: what remains on disk

Everything below is under `docs/tranches/BM/build/bm-1/` (79M at 03:10 on 2026-12-16),
untracked in the main checkout and never staged there. Nothing of this lane is in the main
checkout outside this folder, or on any branch of the main repository. No server, browser or
probe of this lane is left running: each run closed its contexts, its browser and its server in
`finally`, and went through `guarded`.

## Kept

| Path | Size | What it is | When it goes |
|---|---|---|---|
| `trees/t/` | 39M | the one tree: v11.3.0 (`f4f316d1d`) as `git archive` without `docs/`, its own git root. Branch `base` holds v11.3.0 in one commit, and the working copy on it holds the cure (`git -C trees/t diff base` is `cure.patch`; the witness files are intent-to-add entries in the tree's own index). Branch `wi8` holds the dock redesign's tip (`804f6829c`) in one commit and branch `bm3` BM-3's cure on v11.3.0, both left by the stacking runs. `node_modules` links to the main checkout's and was never installed into; `dist/` is the last bytes build, regenerable | when the lane closes: the permission check refuses `rm -rf` on lane trees, so the orchestrator or the owner removes it then, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` |
| `trees/c2/` | 30M | the critic's round-2 tree, not this seat's | the critic's record says |
| `rows/` | 156K | one patch per row, in stack order (00 the witness, 01 the face, 02 the crossfade, 03 no second mark) | keep |
| `cure.patch` | 152K | every row; applies on v11.3.0 | keep |
| `LANDING.md`, `SITES.md`, `CHANGELOG.md`, `ROOT.md` | | the record | keep |
| `critique.md`, `critic/` | 1.2M | the critic's rounds 1 and 2 | keep |
| `readings/r3/{base,cure}/` | 836K | round 3's witness runs in both engines: `run-<engine>-<time>.log` (verbose; the final ones are named in LANDING), `theme-turn-<engine>.json` (every cell's figures, the last run's) | keep |
| `readings/r3-final/`, `r3-unit/`, `r3-mutants/`, `r3-ground/`, `r3-wi8/`, `r3-wi8-colour/`, `r3-bm3/`, `r3-dev/`, `mutants-r3-chromium.log`, `final-runs-r3.log`, `r3-typecheck-*.log` | 820K | 11.2.2's dock-host and sheet-flip on the cure in Chromium; the dark-mode unit files; each part of the press taken out in turn; the press with no click on its own point; the stacks on the dock redesign (with the colour form repeated) and on BM-3; the press cells while they were built; the closing chains' log, with each stop and restart; the types | keep |
| `readings/r2/`, `r2-final/`, `r2-suite/`, `r2-unit/`, `r2-wi8/`, `r2-mutants/`, `r2-colour/`, `r2-timing/`, `final-runs-r2.log`, `stack-wi8.log` | 2.4M | round 2's runs, which LANDING still cites for the parts round 3 did not change (the whole suites, round 2's mutants) | keep |
| `readings/r2-film/` | 516K | one turn filmed in each engine, the frames kept from WebKit (light to dark, 1440): owner question 5's frames | keep until the owner has seen it |
| `readings/r2-dbg/` | 28K | a short run on the way to the plate's cell, cited nowhere | can go; its removal was refused by the permission check this round |
| `readings/probe/` | 224K | the engine probes, round 2's and round 3's `press-whole-*` (a press in the capture's frame on each side, by mouse, by key and by finger) | keep |
| `readings/bytes/` | 44K | each built file's gzip size, base and cure (round 2's cure in `cure-r2.tsv`), and the build logs | keep |
| `readings/r1/`, `r1-dock/`, `r1-final/`, `r1-suite/`, `r1-unit/`, `dbg/`, `final-runs.log`, `final-runs-refused-1840.log` | 1.5M | round 1's readings; `dbg/` is the film behind departure 4 | can go when the lane closes |
| `tools/` | 112K | `witness.sh`, `cut-rows.sh`, `final-runs-r3.sh`, `final-runs-r3b.sh` and `final-runs-r3c.sh` (round 3's closing chains, in order), `mutants-r3.sh`, `stack-r3.sh` (round 3's stacks on the redesign and on BM-3), `probe-press-whole.mjs`, `probe-run.sh`, `bytes.sh`, `tally.py`, `sites-grep.sh`; round 2's `final-runs.sh`, `mutants.sh`, `stack-wi8.sh`, `unit-base.sh`, `summarise.py`, `last-runs.sh` and engine probes | keep |
| `work/sites/` | 1.6M | each site's grep at its ref | regenerable by `tools/sites-grep.sh` |
| `work/handon-r2.txt`, `work/handon-r3.txt` | small | the two hand-ons the round-3 mutant swaps | keep with `mutants-r3.sh` |
| `work/stack/`, `work/stacked.css`, `work/tree-now.patch`, `work/row1-sheet.css` | 416K | round 1's merge copies, and the copies the stacking scripts write | can go; their removal was refused by the permission check this round |
| `work/mutant-keep/` | 64K | the copies the mutant scripts put back (the tree was checked equal to `cure.patch` after the last) | can go, as above |
| `work/src.diff`, `work/{rows,cure}.paths` | small | the cure's src diff the base runs reverse; the path lists `cut-rows.sh` compares | regenerable |

## Deleted this round

Logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: three temporary stage files
(`.merge_file_*`, 13 KB) that `git checkout-index --stage=all` wrote into `trees/t/` during the
first stacking check on BM-3. A removal of the scratch copies above, with absolute paths, was
refused by the permission check at 03:09 and was not tried again; they are listed as "can go".

## Runs stopped and restarted this round

All in `readings/final-runs-r3.log`. At 01:16 the guard refused four mutants and the unit files
for low disk; they ran once when the flag cleared. At 01:33 the chain stopped itself on the
guard's zone warning, whose text holds the word it looked for; it now matches the refusal line
alone. At 02:03 and 02:23 the seat stopped its own chain while it waited on the WebKit lock,
which another session's 90-minute run held, to run the Chromium half first and to change the
witness; nothing had started under the lock either time.
