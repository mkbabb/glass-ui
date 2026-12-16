# BM-6: what remains on disk

Under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6/`, after the build seat's round 3 (2026-12-16). Nothing of this lane is in `/tmp`, in the main checkout or on any branch.

| Path | Size | What it is | Keep or go |
|---|---|---|---|
| `trees/base/` | 30 MB | v11.3.0 as a git archive without `docs/`, its own git root with one commit (the archive). Its working tree holds round 3's cure (`git -C trees/base diff` for the source, the witnesses untracked under `tests/components/presentations/`), equal to `cure.patch`'s tree `071d2172e`. `node_modules` is a symlink to the main checkout's, never installed into | Keep while the lane is open: the brief asks for one tree, reused, and the permission check refuses `rm -rf` on lane trees. It goes when the lane closes, by the owner's hand or a seat allowed to, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` |
| `trees/critic/` | 30 MB | The critics' tree (the same archive; round 2's cure, the critics' probes and runners) | The critics'; it goes with `trees/base/`, by the same hand |
| `rows/` | 120 KB | One patch per row, in stack order | Keep |
| `cure.patch` | 100 KB | The combined patch; applies on v11.3.0 | Keep |
| `critique.md`, `critic-probes.patch`, `critic-r2-probes.patch` | 80 KB | The critics' record and probes | Keep |
| `readings/r3/` | 0.2 MB | Round 3's readings per witness and engine (JSON) and run logs: `base/`, `cure/` (with the unit subset and type logs), `plant-veil-order/`, `plant-column-all/`, `chain.log` (the runs' order and times), `wi8-stack.txt` (the stacking check's outputs) | Keep |
| `readings/r2/` | 0.5 MB | Round 2's runs; the v11.3.0 columns of the four witnesses this round did not change cite them | Keep |
| `readings/base/`, `readings/cure/`, `readings/critic/`, `readings/critic2/`, `readings/critic-r2/` | 1.4 MB | Round 1's readings and the critics', as they were | Keep |
| `tools/` | 24 KB | `witness.sh` (the guarded witness runner, base or cure or a planted side, one engine), `chain-r3.sh` (round 3's runs in order), `plant.py` (puts a named fault in and takes it out), `sum-r3.py` (sums the changed witnesses' readings), `cut-rows.py` (the row cutter) | Keep |
| `work/src.diff` | 36 KB | The cure's src diff, written by each base run and reapplied after it | Keep while the tree carries the cure |
| `work/stage/` | 332 KB | The before and after copies `cut-rows.py` diffs; rewritten on each cut | Regenerable; goes with the tree |
| `work/unit-files.txt` | 5 KB | The unit test files the subset runs | Keep |
| `work/LANDING-r2.md` | 29 KB | A copy of round 2's LANDING taken before this round rewrote it | Goes: its removal was refused by the permission check this round; delete it with the tree |
| `work/plant-r3/` | empty | Where `plant.py` kept a file while its fault ran; both were restored and the tree checked against the cure | Goes, with `work/LANDING-r2.md` |
| `LANDING.md`, `SITES.md`, `CHANGELOG-11.4.0.md`, `ROOT.md` | | The record | Keep |

Deleted this round, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `work/wi8-r3/` (748 KB, the `git archive` copies of the dock branch's, v11.3.0's and the merge base's files for the stacking check, its outputs kept in `readings/r3/wi8-stack.txt`), and rounds 1 and 2's `work/wi8/` (228 KB) and `work/plant/` (36 KB), both regenerable.

No process of this round is left running.
