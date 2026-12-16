#!/usr/bin/env bash
# round2.sh <engine> <part>: round 2's browser readings on one engine, one browser run
# after another, each a node process that opens and closes its own browser. Run under the
# guard (WebKit under --exclusive webkit).
#   a   versus.mjs (both directions, the bridge, the dock taps) and the no-cover plant
#   b   the witness on the round-2 cure and on the gate
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140 || exit 2
E="$1"
case "$2" in
a)
    node tools/versus.mjs --engine "$E" --label r2
    node tools/witness.mjs --dist trees/dist-plant-nocover --engine "$E" --label plant-nocover-r2 --cells toolbar,column,moving,capped
    ;;
b)
    node tools/witness.mjs --dist trees/dist-cure --engine "$E" --label cure-r2
    node tools/witness.mjs --dist trees/dist-gate --engine "$E" --label gate-r2
    ;;
esac
