#!/bin/bash
# round.sh "<message>": commits trees/tree's edits on branch cure (a "fixup! <row>" folds into its row),
# re-applies the rows over the lanes ahead, and rebuilds both packages, both demos and both witness sites.
set -e
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/trees/tree; [ -d "$T/.git" ]
g() { git -C "$T" -c user.name=x -c user.email=x@x "$@"; }
[ "$(g branch --show-current)" = cure ]
if [ -n "$(g status --porcelain)" ]; then g add -A; g commit -qm "$1"; fi
GIT_SEQUENCE_EDITOR=: g rebase -q -i --autosquash base; g log --oneline base..cure | cat
bash "$P/tools/lanes.sh" 2>&1 | grep -E 'conflicts|error' || true; g log --oneline lanes..on-lanes | wc -l
bash "$P/tools/build.sh" on-lanes all 2>&1 | tail -1; g checkout -q cure; bash "$P/tools/build.sh" cure all 2>&1 | tail -1
for x in on-lanes cure; do NO_COLOR=1 bash "$P/witness/build.sh" $x 2>&1 | tail -1; done
