#!/bin/bash
# again.sh: folds the fixups on branch cure, re-applies on the lanes ahead, checks types, builds both
# packages, demos and witness sites, and writes the patches.
P=$(cd "$(dirname "$0")/.." && pwd); cd "$P" || exit 1
tools/g.sh checkout -q cure && GIT_SEQUENCE_EDITOR=: tools/g.sh rebase -q -i --autosquash base || exit 1
bash tools/lanes.sh > readings/lanes-r2.txt 2>&1 || { echo "lanes stopped"; exit 1; }
grep -E 'conflicts:|^row' readings/lanes-r2.txt; [ "$(tools/g.sh log --oneline lanes..on-lanes | wc -l | tr -d ' ')" = 7 ] || { echo "rows missing"; exit 1; }
bash tools/both.sh; for b in on-lanes cure; do NO_COLOR=1 bash witness/build.sh $b 2>&1 | tail -1; done
bash tools/patches.sh
