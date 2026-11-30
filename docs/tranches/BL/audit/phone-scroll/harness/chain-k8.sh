#!/usr/bin/env bash
# chain-k8.sh <chromium|webkit>: round 8's browser lanes for one engine, one browser at a
# time inside one guarded run:
#   guarded [--exclusive webkit] --timeout 75 -- ./chain-k8.sh <engine>
# plain = release/11.1.1 at 82d8691c8, cure = it with cure.patch, slide = it with both
# patches, c1112 = release/11.1.2 at 980ecba68 with cure.patch. The two blocking items'
# lanes run first: the frost sampler under the translate past the edge (edge, halo) and the
# ladder the host moves while the sheet rises (refit). With K8_SKIP_EDGE set, the first two
# are left out (WebKit's were read first, on their own: logs/k8/first-webkit.log).
cd "$(dirname "$0")"
E="$1"
THREE="plain:k8-plain:5991 cure:k8-cure:5992 slide:k8-slide:5993"
EXITS="plain:k8-plain:5991 cure:k8-cure:5992 c1112:k8-1112:5994"
echo "chain-k8 $E start $(date +%T)"
if [ -z "${K8_SKIP_EDGE:-}" ]; then
    ./batch-k8.sh "$E" critic-q7.mjs edge
    ./batch-k8.sh "$E" witness-r8.mjs halo
fi
K8_TREES="$THREE" ./batch-k8.sh "$E" critic-q7.mjs refit
./batch-k8.sh "$E" critic-q7.mjs strip
./batch-k8.sh "$E" critic-q7.mjs lands
./batch-k8.sh "$E" witness-r8.mjs held
K8_TREES="$EXITS" ./batch-k8.sh "$E" exits.mjs
./batch-k8.sh "$E" critic-r6.mjs settle
./batch-k8.sh "$E" critic-r6.mjs hist
./batch-k8.sh "$E" witness-r7.mjs rtl
echo "chain-k8 $E done $(date +%T)"
