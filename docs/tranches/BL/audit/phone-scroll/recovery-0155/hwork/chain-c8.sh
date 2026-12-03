#!/usr/bin/env bash
# chain-c8.sh <chromium|webkit|webkit-rest>: the round-8 critic's browser lanes for one engine,
# one browser at a time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 75 -- ./chain-c8.sh <engine>
# plain = release/11.1.1 at 82d8691c8, cure = it with cure.patch, c1112 = release/11.1.2 at
# its head (697e7b750) with cure.patch, fix = cure with this critic's one-line trial in
# SheetContent.vue (the floor reconciled with the ladder at a reopen mid-exit). This critic's
# floor lane first, then the record's lanes read again on these trees. `webkit-rest` runs the
# WebKit lanes the owner's pause of 2026-11-29 22:40 stopped (the floor lane on the fix tree,
# held on c1112, exits, rtl and the touch and wheel probes); the earlier lanes' data stand.
cd "$(dirname "$0")"
E="$1"
THREE="plain:c8-plain:6181 cure:c8-cure:6182 c1112:c8-1112:6183"
FIX="fix:c8-fixb:6184"
echo "chain-c8 $E start $(date +%T)"
if [ "$E" = webkit-rest ]; then
    C8_TREES="$FIX" ./batch-c8.sh webkit critic-c8.mjs floor
    C8_TREES="c1112:c8-1112:6183" ./batch-c8.sh webkit witness-r8.mjs held
    C8_TREES="$THREE" ./batch-c8.sh webkit exits.mjs
    ./batch-c8.sh webkit witness-r7.mjs rtl
    C8_TREES="$THREE" ./batch-c8.sh webkit-touch probe.mjs all 390x844
    ./batch-c8.sh webkit-wheel probe.mjs all 390x844
    echo "chain-c8 $E done $(date +%T)"
    exit 0
fi
C8_TREES="$THREE $FIX" ./batch-c8.sh "$E" critic-c8.mjs floor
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
fi
echo "chain-c8 $E done $(date +%T)"
