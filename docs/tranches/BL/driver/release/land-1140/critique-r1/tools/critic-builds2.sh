#!/usr/bin/env bash
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1; T=$L/trees/c-head
cd "$T" || exit 2
"$C/tools/build-player.sh" land head
"$C/tools/build-player.sh" bm3-cure bm3-red
WHICH=player node node_modules/vite/bin/vite.js build --config "$C/tools/bm3/vite.bundles.config.mts"
WHICH=origin node node_modules/vite/bin/vite.js build --config "$C/tools/bm3/vite.bundles.config.mts"
