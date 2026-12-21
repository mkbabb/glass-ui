#!/usr/bin/env bash
# build-p1.sh: part 1's lanes' witness pages and bundles from the tree's head (`land`), for
# their readings on part 2's head: the carousel rows' harness (trees/dist-rows-head), BM-3's
# player and origin bundles (trees/bm3w/proof/out), the head's demo build copied as BM-3's
# builds/demo-cure, and the settle player's bundle (trees/player/player-head). BM-5's page is
# builds.sh's bm5-head. Run under the guard (one heavy run).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/t
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ "$(git -C "$T" branch --show-current)" = land ] || { echo "tree not on land"; exit 2; }
[ -d "$T/dist-demo" ] || { echo "no demo build in the tree"; exit 2; }
# The demo build first: build-rows.sh builds into the same dist-demo and moves it away.
mkdir -p "$L/trees/bm3w/builds"; [ -d "$L/trees/bm3w/builds/demo-cure" ] && rm -r "$L/trees/bm3w/builds/demo-cure"
cp -R "$T/dist-demo" "$L/trees/bm3w/builds/demo-cure"
"$L/tools/build-rows.sh" land rows-head
( cd "$T" && WHICH=player node node_modules/vite/bin/vite.js build --config "$L/tools/bm3/vite.bundles.config.mts" )
( cd "$T" && WHICH=origin node node_modules/vite/bin/vite.js build --config "$L/tools/bm3/vite.bundles.config.mts" )
"$L/tools/build-player.sh" land head
ls -la "$L/trees/bm3w/proof/out" "$L/trees/player"
