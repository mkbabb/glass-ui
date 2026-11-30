#!/usr/bin/env bash
# chain-k7w.sh: round 7's WebKit lanes (chain-k7.sh's, with the ungated tree's held lane),
# one browser at a time inside one guarded run:
#   guarded --exclusive webkit --timeout 90 -- ./chain-k7w.sh
# ungated = the cured tree with the floor held at the lowest rung (the scrim's fade and the
# side plate's slide past its edge on whenever the sheet is below that rung), as the fourth
# to sixth rounds had them, on 11.1.1's engine.
cd "$(dirname "$0")"
E=webkit
echo "chain-k7w start $(date +%T)"
./batch-k7.sh "$E" witness-r8.mjs held
K7_TREES="ungated:k7-ungated:5795" ./batch-k7.sh "$E" witness-r8.mjs held
./batch-k7.sh "$E" critic-r6.mjs hist
./batch-k7.sh "$E" critic-r6.mjs settle
K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792" ./batch-k7.sh "$E" witness-r7.mjs rtl
./batch-k7.sh "$E" witness-r7.mjs frames
K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792 slide:k7-slide:5794" ./batch-k7.sh "$E" witness-r8.mjs turn
K7_TREES="plain:k7-plain:5791 slide:k7-slide:5794" ./batch-k7.sh "$E" witness-r8.mjs reaim
./batch-k7.sh "$E" exits.mjs
echo "chain-k7w done $(date +%T)"
