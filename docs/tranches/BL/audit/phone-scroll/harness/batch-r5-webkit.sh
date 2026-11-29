#!/usr/bin/env bash
# batch-r5-webkit.sh: the fifth round's Playwright WebKit readings (round 3 of the cure),
# the plain tree (release/11.1.1) on 5471 and the cured tree on 5472, one browser at a
# time, into data/r5/ (logs in logs/r5/). The servers run inside this batch.
# Under the guard: guarded --exclusive webkit --timeout 75 -- ./batch-r5-webkit.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r5.sh
for t in plain:5471 cure:5472; do
    tree=${t%%:*}; port=${t##*:}
    node modal.mjs webkit $port data/r5/modal-webkit-$tree.json > logs/r5/modal-webkit-$tree.log 2>&1
    node probe.mjs webkit-wheel $port data/r5/wheel-webkit-$tree-390.json all 390x844 > logs/r5/wheel-webkit-$tree-390.log 2>&1
    node probe.mjs webkit-wheel $port data/r5/wheel-webkit-$tree-844.json all 844x390 > logs/r5/wheel-webkit-$tree-844.log 2>&1
    node probe.mjs webkit-touch $port data/r5/tap-webkit-$tree-390.json all 390x844 > logs/r5/tap-webkit-$tree-390.log 2>&1
    node probe.mjs webkit-touch $port data/r5/tap-webkit-$tree-844.json all 844x390 > logs/r5/tap-webkit-$tree-844.log 2>&1
    node probe.mjs fine-webkit $port data/r5/fine-webkit-$tree-390.json select:4,dock-select:4,drawer:3,pdrawer:3,popover:2,dropdown:4 390x844 > logs/r5/fine-webkit-$tree-390.log 2>&1
    node exits.mjs webkit $port data/r5/exits-webkit-$tree.json > logs/r5/exits-webkit-$tree.log 2>&1
    node nested.mjs webkit $port data/r5/nested-webkit-$tree.json nested,dsel,scrim > logs/r5/nested-webkit-$tree.log 2>&1
    node witness-r5.mjs webkit $port data/r5/witness-webkit-$tree.json > logs/r5/witness-webkit-$tree.log 2>&1
done
node cuts.mjs webkit 5472 data/r5/cuts-webkit-cure.json > logs/r5/cuts-webkit-cure.log 2>&1
echo done
