#!/usr/bin/env bash
# build-land.sh: the lanes' witness pages and bundles from the tree's head (`land`), for round
# 2's head readings: the rows harness (trees/dist-rows-land), the player (trees/player/
# player-land), BM-5's page (trees/harness-land), BM-3's player and origin bundles
# (trees/bm3w/proof/out) and BM-13's fit bundle (trees/b13/out). The demo build for BM-3 is
# head.sh's demo step. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
"$L/tools/build-rows.sh" land rows-land
"$L/tools/build-player.sh" land land
"$L/tools/build-bm5.sh" land land
cd "$T" && WHICH=player node node_modules/vite/bin/vite.js build --config "$L/tools/bm3/vite.bundles.config.mts"
cd "$T" && WHICH=origin node node_modules/vite/bin/vite.js build --config "$L/tools/bm3/vite.bundles.config.mts"
cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/tools/bm13/vite.fit.config.mjs"
ls -la "$L/trees/bm3w/proof/out" "$L/trees/b13/out"
