#!/usr/bin/env bash
# lanes-r8.sh <chromium|webkit>: round 6's browser lanes for one engine, one browser at a
# time inside one guarded run (the Chromium run builds the pages first). witness-r8's lanes on all four trees (plain, r5, cure,
# c1112), then G-2's lanes on the cure and on 11.1.2 with the cure: exits.mjs and
# witness-r7's frames (and, in Chromium, its stall lane on the cure). The order puts the
# reads this round needs first. Under the guard:
#   guarded [--exclusive webkit] --timeout 90 -- ./lanes-r8.sh <engine>
cd "$(dirname "$0")"
E="$1"
GPU=""; [ "$E" = chromium ] && GPU=gpu
# The Chromium run builds the four trees' pages first (build-r8.sh), inside its own slot.
if [ "$E" = chromium ]; then
    for t in b6-cure b6-plain b6-r5 b6-1112; do ./build-r8.sh ../trees/$t > logs/r8/build-$t.log 2>&1; echo "build $t rc=$? $(date +%T)"; done
fi
./batch-r8.sh "$E" witness-r8.mjs held
./batch-r8.sh "$E" witness-r8.mjs turn $GPU
./batch-r8.sh "$E" witness-r8.mjs reaim $GPU
R8_TREES="plain:b6-plain:5591 r5:b6-r5:5592 cure:b6-cure:5593" ./batch-r8.sh "$E" witness-r8.mjs halo $GPU
R8_TREES="cure:b6-cure:5593" ./batch-r8.sh "$E" exits.mjs
R8_TREES="cure:b6-cure:5593" ./batch-r8.sh "$E" witness-r7.mjs frames $GPU
[ "$E" = chromium ] && R8_TREES="cure:b6-cure:5593" ./batch-r8.sh chromium witness-r7.mjs stall gpu
R8_TREES="c1112:b6-1112:5594" ./batch-r8.sh "$E" exits.mjs
R8_TREES="c1112:b6-1112:5594" ./batch-r8.sh "$E" witness-r7.mjs frames $GPU
echo "lanes-r8 $E done $(date +%T)"
