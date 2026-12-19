#!/usr/bin/env bash
# build-head.sh: the lanes' witness pages and bundles from the tree's head (`land`): the rows
# harness (trees/dist-rows-head), BM-3's player and origin bundles (trees/bm3w/proof/out),
# BM-5's page (trees/harness-head) and BM-13's fit bundle (trees/b13/out). The head's demo
# build for BM-3 is head.sh's demo step. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
"$L/critique-r1/tools/build-rows.sh" land rows-head
cd "$T" && WHICH=player node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/bm3/vite.bundles.config.mts"
cd "$T" && WHICH=origin node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/bm3/vite.bundles.config.mts"
"$L/critique-r1/tools/build-bm5.sh" land head
cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/critique-r1/tools/bm13/vite.fit.config.mjs"
ls -la "$L/trees/bm3w/proof/out" "$L/trees/b13/out"
