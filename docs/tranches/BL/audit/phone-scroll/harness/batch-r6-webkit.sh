#!/usr/bin/env bash
# batch-r6-webkit.sh: the sixth pass's Playwright WebKit battery (round 4 of the cure):
# witness-r6.mjs's three lanes on both trees; every other lane on the cured tree (5482),
# and the exits cells new this pass on the plain tree (5481). The fine-pointer read is
# critic-r3.mjs's bounded lane (Popover, menu, drawer; a mouse never reaches the Select's
# trigger in this engine). Under the guard:
#   guarded --exclusive webkit --timeout 85 -- ./batch-r6-webkit.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r6.sh
for t in plain:5481 cure:5482; do
    tree=${t%%:*}; port=${t##*:}
    for lane in sheet gutter gutter-legacy; do
        node witness-r6.mjs webkit $port data/r6/w6-$lane-webkit-$tree.json $lane > logs/r6/w6-$lane-webkit-$tree.log 2>&1
    done
done
node exits.mjs webkit 5481 data/r6/exits-webkit-plain-new.json det-free,pdrawer-bar,right-det-free > logs/r6/exits-webkit-plain-new.log 2>&1
node modal.mjs webkit 5482 data/r6/modal-webkit-cure.json > logs/r6/modal-webkit-cure.log 2>&1
node probe.mjs webkit-wheel 5482 data/r6/wheel-webkit-cure-390.json all 390x844 > logs/r6/wheel-webkit-cure-390.log 2>&1
node probe.mjs webkit-wheel 5482 data/r6/wheel-webkit-cure-844.json all 844x390 > logs/r6/wheel-webkit-cure-844.log 2>&1
node probe.mjs webkit-touch 5482 data/r6/tap-webkit-cure-390.json all 390x844 > logs/r6/tap-webkit-cure-390.log 2>&1
node probe.mjs webkit-touch 5482 data/r6/tap-webkit-cure-844.json all 844x390 > logs/r6/tap-webkit-cure-844.log 2>&1
node critic-r3.mjs webkit fine 5482 data/r6/fine-webkit-cure.json > logs/r6/fine-webkit-cure.log 2>&1
node exits.mjs webkit 5482 data/r6/exits-webkit-cure.json > logs/r6/exits-webkit-cure.log 2>&1
node nested.mjs webkit 5482 data/r6/nested-webkit-cure.json nested,dsel,scrim > logs/r6/nested-webkit-cure.log 2>&1
node cuts.mjs webkit 5482 data/r6/cuts-webkit-cure.json > logs/r6/cuts-webkit-cure.log 2>&1
echo done
