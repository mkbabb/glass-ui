#!/usr/bin/env bash
# chain-k7.sh <chromium|webkit>: round 7's browser lanes for one engine, one browser at a
# time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 90 -- ./chain-k7.sh <engine>
# plain = release/11.1.1, cure = it with cure.patch, c1112 = release/11.1.2 with
# cure.patch, slide = release/11.1.1 with cure.patch and slide.patch.
cd "$(dirname "$0")"
E="$1"
GPU=""; [ "$E" = chromium ] && GPU=gpu
echo "chain-k7 $E start $(date +%T)"
./batch-k7.sh "$E" witness-r8.mjs held
./batch-k7.sh "$E" critic-r6.mjs hist
./batch-k7.sh "$E" critic-r6.mjs settle
[ "$E" = chromium ] && K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792 slide:k7-slide:5794" ./batch-k7.sh chromium critic-r6.mjs histcpu
K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792" ./batch-k7.sh "$E" witness-r7.mjs rtl
K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792 c1112:k7-1112:5793 slide:k7-slide:5794" ./batch-k7.sh "$E" witness-r7.mjs frames $GPU
K7_TREES="plain:k7-plain:5791 cure:k7-cure:5792 slide:k7-slide:5794" ./batch-k7.sh "$E" witness-r8.mjs turn $GPU
K7_TREES="plain:k7-plain:5791 slide:k7-slide:5794" ./batch-k7.sh "$E" witness-r8.mjs reaim $GPU
./batch-k7.sh "$E" exits.mjs
echo "chain-k7 $E done $(date +%T)"
