# BM-6: what remains on disk

Under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6/`, after the build seat's round 2 (2026-12-15). Nothing of this lane is in `/tmp`, in the main checkout or on any branch.

| Path | Size | What it is | Keep or go |
|---|---|---|---|
| `trees/base/` | 30 MB | v11.3.0 as a git archive without `docs/`, its own git root with one commit (the archive). Its working tree holds round 2's cure (`git -C trees/base diff` for the source, the witnesses untracked under `tests/components/presentations/`). `node_modules` is a symlink to the main checkout's, never installed into | Keep while the lane is open: the brief asks for one tree, reused, and the permission check refuses `rm -rf` on lane trees. It goes when the lane closes, by the owner's hand or a seat allowed to, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` |
| `trees/critic/` | 30 MB | The round-1 critic's tree (the same archive, round 1's cure staged, the critic's probes in its working tree, `run-side.sh`) | The critic's; it goes with `trees/base/`, by the same hand |
| `rows/` | 112 KB | One patch per row, in stack order | Keep |
| `cure.patch` | 96 KB | The combined patch; applies on v11.3.0 | Keep |
| `critic-probes.patch`, `critique.md` | 44 KB | The round-1 critic's probes and record | Keep |
| `readings/r2/` | 0.5 MB | Round 2's readings per witness and engine (JSON), the run logs (the 16:52 Chromium log is the first calibration of the veil and chrome witnesses; the chrome witness's final readings are its 17:43 to 17:45 reruns), the unit and type logs, and the planted runs (`plant-cure/`, `plant-layer-cure/`) | Keep |
| `readings/base/`, `readings/cure/`, `readings/critic/` | 0.7 MB | Round 1's readings and the critic's, as they were | Keep |
| `tools/witness.sh`, `tools/cut-rows.py` | 12 KB | The guarded witness runner (base or cure, one engine; readings to `readings/r2/`) and the row cutter | Keep |
| `work/src.diff` | small | The cure's src diff, written by each base run and reapplied after it | Keep while the tree carries the cure |
| `work/stage/` | 328 KB | The before and after copies `cut-rows.py` diffs; rewritten on each cut | Regenerable; goes with the tree |
| `work/wi8/` | 228 KB | Round 1's copy of the dock redesign's dialog, menu, ExpandableContainer and `reveal.css` files at `56e443d95` (`git archive`) | Regenerable. The permission check refused its removal in round 2; it goes with the tree |
| `work/plant/` | 36 KB | The copies of `DialogContent.vue` and the ExpandableContainer styles kept while the planted runs ran; the tree was restored from them each time and checked against `work/src.diff` | Regenerable. Its removal was refused with `work/wi8/`; it goes with the tree |
| `work/unit-files.txt` | 4 KB | The unit test files the subset runs | Keep |
| `LANDING.md`, `SITES.md`, `CHANGELOG-11.4.0.md`, `ROOT.md` | | The record | Keep |

Deleted this round, each logged in `DELETED.tsv`: `work/wi8-r2/` (236 KB, the dock branch's ten touched files and the merged dialog pair for the stacking check). `work/src-r2.diff`, a stray copy of the source diff, was removed as well.

No process of this round is left running.
