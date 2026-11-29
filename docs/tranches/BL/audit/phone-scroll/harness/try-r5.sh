#!/usr/bin/env bash
# try-r5.sh: the fifth round's first Chromium part (round 3 of the cure), sized for one
# 15-minute guarded call: the modal cells, the exits, the two Sheet rows and the fine
# pointer, on the plain tree (5471) and the cured tree (5472). Its arguments are ignored.
# The rest of the Chromium readings are batch-r5-chromium.sh's.
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r5.sh
for t in plain:5471 cure:5472; do
    tree=${t%%:*}; port=${t##*:}
    node witness-r5.mjs chromium $port data/r5/witness-chromium-$tree.json > logs/r5/witness-chromium-$tree.log 2>&1
    node modal.mjs chromium $port data/r5/modal-chromium-$tree.json > logs/r5/modal-chromium-$tree.log 2>&1
    node exits.mjs chromium $port data/r5/exits-chromium-$tree.json > logs/r5/exits-chromium-$tree.log 2>&1
    node probe.mjs fine-chromium $port data/r5/fine-chromium-$tree-390.json select:4,dock-select:4,drawer:3,pdrawer:3,popover:2,dropdown:4 390x844 > logs/r5/fine-chromium-$tree-390.log 2>&1
done
echo part-a done
