#!/usr/bin/env bash
# chain-c8.sh <chromium|webkit>: the round-8 critic's browser lanes for one engine, one browser
# at a time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 75 -- ./chain-c8.sh <engine>
# plain = release/11.1.1 at 82d8691c8, cure = it with cure.patch, c1112 = release/11.1.2 at
# its head (697e7b750) with cure.patch. This critic's floor lane first, then the record's
# lanes read again on these trees.
cd "$(dirname "$0")"
E="$1"
THREE="plain:c8-plain:6181 cure:c8-cure:6182 c1112:c8-1112:6183"
echo "chain-c8 $E start $(date +%T)"
C8_TREES="$THREE" ./batch-c8.sh "$E" critic-c8.mjs floor
./batch-c8.sh "$E" critic-q7.mjs edge
./batch-c8.sh "$E" witness-r8.mjs halo
C8_TREES="$THREE" ./batch-c8.sh "$E" critic-q7.mjs refit
./batch-c8.sh "$E" critic-q7.mjs strip
./batch-c8.sh "$E" critic-q7.mjs lands
C8_TREES="$THREE" ./batch-c8.sh "$E" witness-r8.mjs held
C8_TREES="$THREE" ./batch-c8.sh "$E" exits.mjs
./batch-c8.sh "$E" witness-r7.mjs rtl
if [ "$E" = chromium ]; then
    C8_TREES="$THREE" ./batch-c8.sh chromium probe.mjs all 390x844
    C8_TREES="$THREE" ./batch-c8.sh chromium probe.mjs all 844x390
else
    ./batch-c8.sh webkit-touch probe.mjs all 390x844
fi
echo "chain-c8 $E done $(date +%T)"
