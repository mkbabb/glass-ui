#!/usr/bin/env bash
# try-r6.sh: the sixth pass's first Chromium part (round 4 of the cure): witness-r6.mjs's
# sheet, gutter and gutter-legacy lanes on the plain tree (5481) and the cured tree (5482).
# Under the guard: guarded --timeout 30 -- ./try-r6.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r6.sh
for t in plain:5481 cure:5482; do
    tree=${t%%:*}; port=${t##*:}
    for lane in sheet gutter gutter-legacy; do
        node witness-r6.mjs chromium $port data/r6/w6-$lane-chromium-$tree.json $lane > logs/r6/w6-$lane-chromium-$tree.log 2>&1
    done
done
echo try-r6 done
