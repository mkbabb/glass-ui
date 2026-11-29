#!/usr/bin/env bash
# batch-r6-chromium.sh: the sixth pass's Chromium battery (round 4 of the cure):
# witness-r6.mjs's three lanes on both trees; every other lane on the cured tree (5482),
# and on the plain tree (5481) the exits cells new this pass, since the plain tree and
# the other lanes' cells are as the fifth pass read them. The
# servers run inside this batch. Under the guard: guarded --timeout 85 -- ./batch-r6-chromium.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r6.sh
for t in plain:5481 cure:5482; do
    tree=${t%%:*}; port=${t##*:}
    for lane in sheet gutter gutter-legacy; do
        node witness-r6.mjs chromium $port data/r6/w6-$lane-chromium-$tree.json $lane > logs/r6/w6-$lane-chromium-$tree.log 2>&1
    done
done
node exits.mjs chromium 5481 data/r6/exits-chromium-plain-new.json det-free,pdrawer-bar,right-det-free > logs/r6/exits-chromium-plain-new.log 2>&1
node modal.mjs chromium 5482 data/r6/modal-chromium-cure.json > logs/r6/modal-chromium-cure.log 2>&1
node exits.mjs chromium 5482 data/r6/exits-chromium-cure.json > logs/r6/exits-chromium-cure.log 2>&1
node probe.mjs fine-chromium 5482 data/r6/fine-chromium-cure-390.json select:4,dock-select:4,drawer:3,pdrawer:3,popover:2,dropdown:4 390x844 > logs/r6/fine-chromium-cure-390.log 2>&1
node probe.mjs chromium 5482 data/r6/touch-chromium-cure-390.json all 390x844 > logs/r6/touch-chromium-cure-390.log 2>&1
node probe.mjs chromium 5482 data/r6/touch-chromium-cure-844.json all 844x390 > logs/r6/touch-chromium-cure-844.log 2>&1
node nested.mjs chromium 5482 data/r6/nested-chromium-cure.json nested,dsel,chips,mouse,scrim > logs/r6/nested-chromium-cure.log 2>&1
node critic-r3.mjs chromium detopen 5482 data/r6/detopen-chromium-cure.json > logs/r6/detopen-chromium-cure.log 2>&1
node cuts.mjs chromium 5482 data/r6/cuts-chromium-cure.json > logs/r6/cuts-chromium-cure.log 2>&1
echo done
