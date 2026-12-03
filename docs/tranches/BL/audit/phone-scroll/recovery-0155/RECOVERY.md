# The 2026-12-03 01:55 reset, and what was put back

## What happened

At 01:55:10 a seat in the phone-register lane (its round 1 critic) ran a stack test in the Bash tool's zsh. One line of it read `mkdir -p $S/stack && rm -rf $S/stack/* && cd $S/stack && git init -q && ...`. The folder was empty, so zsh stopped that line at "no matches found" and the `cd` never ran. The script went on in the shell's own folder, the main checkout. There it ran `git checkout -q -- .`, which put every modified tracked file in the checkout back to the index (HEAD). Then it ran `git apply --include=src/components/sheet/styles.css design/repin-leave/landing.patch`, which wrote the leave fix's hunk into master's `src/components/sheet/styles.css`.

Lost were the uncommitted edits to tracked files at that moment:
- this folder's round 8 critique, appended to VERIFY.md on 2026-12-01 and never committed, and the critic's edits to five harness scripts;
- the ports lane's records from its earlier build attempts (design/ports-1112). Its build seat saw the reset and rewrote the records from scratch, so nothing there is restored;
- the dock hover lane's round 4 edits, which its build seat restored from its own reads.

Dock-rail lost nothing: its round 3 build started at 01:44 and wrote its record after 02:22. Untracked files were not touched, so the phone-register lane (untracked until 84753bce2) was safe.

## What was put back (2026-12-03, about 05:30)

- **VERIFY.md.** The round 8 critique, rebuilt by replaying the critic's own steps from its transcript (the Write and the 20 shell steps in `steps/`, the scratchpad path pointed at `work/`; the last step, the append, skipped). The draft comes to 411 lines, as the critic's own `wc -l` read. Appended to HEAD's 1,997 lines, VERIFY.md is again 2,408 lines with "## Round 8 of the cure: the critic (2026-12-01)" at line 1999, both as the critic's append printed.
- **Five harness scripts.** `combine-c8.sh`, `chain-c8.sh`, `run-c8.sh`, `summarize-c8.py` and `c8-leave-lower.test.ts`, rebuilt by replaying the critic's five edits (`harness-steps/` 01, 02, 06, 08 and 09) on HEAD's copies. Two replays from fresh copies came out byte for byte the same.
- **Master's sheet styles.** The landing hunk was taken out with `git apply -R --include=src/components/sheet/styles.css landing.patch` (the file before that is `main-sheet-styles.before-reverse.css`); `git diff` on the file is then empty.

Not put back: the critic's run outputs in `harness/logs/c8/` and `harness/data/c8/witness-r8-held-webkit-c1112.json`. They are back at the 2026-11-29 checkpoint. VERIFY.md's round 8 tables carry the numbers those runs gave. The critic's new files (`merge-c8.py`, `extra-c8.sh`, `extra2-c8.sh` and its `data/c8/critic-*.json`) were untracked and are intact.

## So it cannot happen again

A lane's script runs in bash under `set -euo pipefail` (a script file, or `bash -c`), never as a chain in the Bash tool's zsh, and every git command names its tree with `git -C` and a path the script has checked. From 2026-12-03 every lane brief says so.
