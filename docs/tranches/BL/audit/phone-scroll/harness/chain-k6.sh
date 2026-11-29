#!/usr/bin/env bash
# chain-k6.sh <chromium|webkit>: the round-6 critic's browser lanes for one engine, one
# browser at a time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 90 -- ./chain-k6.sh <engine>
cd "$(dirname "$0")"
E="$1"
GPU=""; [ "$E" = chromium ] && GPU=gpu
./batch-k6.sh "$E" critic-r6.mjs hist
./batch-k6.sh "$E" critic-r6.mjs fling
./batch-k6.sh "$E" critic-r6.mjs idle
./batch-k6.sh "$E" witness-r8.mjs held
./batch-k6.sh "$E" witness-r8.mjs turn $GPU
K6_TREES="cure:k6-cure:5692 c1112:k6-1112:5693" ./batch-k6.sh "$E" exits.mjs
[ "$E" = chromium ] && K6_TREES="plain:k6-plain:5691 cure:k6-cure:5692" ./batch-k6.sh chromium witness-r7.mjs frames gpu
echo "chain-k6 $E done $(date +%T)"
# Added while the WebKit run was under way (bash reads the script as it goes): the settle lane.
./batch-k6.sh "$E" critic-r6.mjs settle
echo "chain-k6 $E settle done $(date +%T)"
