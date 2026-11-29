#!/usr/bin/env bash
# recheck-r6.sh: the sixth pass's one re-read (round 4 of the cure). In the Chromium battery
# the cured tree's detented sheet at 844x390 (`detents:40`) closed on the swipe from its top
# rung where both trees had settled on its lowest rung in the fifth pass. This reads that
# cell three times on each tree, one browser per run. Under the guard:
#   guarded --timeout 20 -- ./recheck-r6.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r6.sh
for k in 1 2 3; do
    for t in plain:5481 cure:5482; do
        tree=${t%%:*}; port=${t##*:}
        node probe.mjs chromium $port data/r6/recheck-detents-$tree-$k.json detents:40 844x390 > logs/r6/recheck-detents-$tree-$k.log 2>&1
    done
done
echo done
