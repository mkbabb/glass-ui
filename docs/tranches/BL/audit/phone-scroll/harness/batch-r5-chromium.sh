#!/usr/bin/env bash
# batch-r5-chromium.sh: the fifth round's Chromium readings (round 3 of the cure), the
# plain tree (release/11.1.1) on 5471 and the cured tree on 5472, one browser at a time,
# into data/r5/ (logs in logs/r5/). The servers run inside this batch.
# Under the guard: guarded --timeout 85 -- ./batch-r5-chromium.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r5.sh
for t in plain:5471 cure:5472; do
    tree=${t%%:*}; port=${t##*:}
    node witness-r5.mjs chromium $port data/r5/witness-chromium-$tree.json > logs/r5/witness-chromium-$tree.log 2>&1
    node modal.mjs chromium $port data/r5/modal-chromium-$tree.json > logs/r5/modal-chromium-$tree.log 2>&1
    node exits.mjs chromium $port data/r5/exits-chromium-$tree.json > logs/r5/exits-chromium-$tree.log 2>&1
    node probe.mjs fine-chromium $port data/r5/fine-chromium-$tree-390.json select:4,dock-select:4,drawer:3,pdrawer:3,popover:2,dropdown:4 390x844 > logs/r5/fine-chromium-$tree-390.log 2>&1
    node probe.mjs chromium $port data/r5/touch-chromium-$tree-390.json all 390x844 > logs/r5/touch-chromium-$tree-390.log 2>&1
    node probe.mjs chromium $port data/r5/touch-chromium-$tree-844.json all 844x390 > logs/r5/touch-chromium-$tree-844.log 2>&1
    node nested.mjs chromium $port data/r5/nested-chromium-$tree.json nested,dsel,chips,mouse,scrim > logs/r5/nested-chromium-$tree.log 2>&1
done
node cuts.mjs chromium 5472 data/r5/cuts-chromium-cure.json > logs/r5/cuts-chromium-cure.log 2>&1
echo done
