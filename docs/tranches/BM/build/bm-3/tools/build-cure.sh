#!/usr/bin/env bash
# build-cure.sh: the cure's demo dist (builds/demo-cure) and the witness page's player bundle
# (proof/out/player-cure.js), each from the tree's cure head. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
"$L/tools/demo-build.sh" cure cure ../../tools/vite.demo.cure.config.mts
cd "$T"
node node_modules/vite/bin/vite.js build --config "$L/tools/vite.player.config.mts" > "$L/readings/player-build.txt" 2>&1 || { tail -20 "$L/readings/player-build.txt"; exit 1; }
ls -la "$L/proof/out/"
