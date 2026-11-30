#!/usr/bin/env bash
# chain-q7.sh <chromium|webkit>: the round-7 critic's browser lanes for one engine, one
# browser at a time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 60 -- ./chain-q7.sh <engine>
# plain = release/11.1.1 at 82d8691c8, cure = it with cure.patch.
cd "$(dirname "$0")"
E="$1"
echo "chain-q7 $E start $(date +%T)"
./batch-q7.sh "$E" critic-q7.mjs edge
./batch-q7.sh "$E" critic-q7.mjs strip
./batch-q7.sh "$E" critic-q7.mjs lands
./batch-q7.sh "$E" witness-r8.mjs halo
./batch-q7.sh "$E" witness-r8.mjs held
./batch-q7.sh "$E" exits.mjs
./batch-q7.sh "$E" critic-r6.mjs settle
./batch-q7.sh "$E" witness-r7.mjs rtl
if [ "$E" = chromium ]; then
    ./batch-q7.sh chromium probe.mjs all
    ./batch-q7.sh chromium probe.mjs all 844x390
    ./batch-q7.sh chromium critic-r6.mjs hist
else
    ./batch-q7.sh webkit modal.mjs
fi
if [ "$E" = webkit ]; then
    Q7_TREES="plain:q7r-plain:5893 cure:q7r-cure:5894" ./batch-q7.sh webkit critic-q7.mjs refit
fi
echo "chain-q7 $E done $(date +%T)"
