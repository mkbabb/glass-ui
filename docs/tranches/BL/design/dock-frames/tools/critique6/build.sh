#!/usr/bin/env bash
# build.sh <tree-dir>: the round-5 critic's copy of tools/root/slim/build.sh. The animation
# harness's app/ folder, which that script copies anim.css and the dock page from, was lost
# on 2026-11-29, so this copy takes anim.css as recovered from the harness's compiled CSS
# (slim/anim.css here) and a stand-in for the dock page, which no cell of this round opens.
# It copies the slim page and its mounts into <tree>/slim and builds it into <tree>/slim-dist.
# Library source is never touched.
set -euo pipefail
SLIM="$(cd "$(dirname "$0")/../root/slim" && pwd)"
C="$(cd "$(dirname "$0")/slim" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim" && mkdir -p "$TREE/slim/mounts"
cp "$SLIM/index.html" "$SLIM/main.ts" "$SLIM/vite.slim.config.ts" "$TREE/slim/"
cp "$C/anim.css" "$TREE/slim/anim.css"
cp "$C/dock.vue" "$TREE/slim/mounts/dock.vue"
cp "$SLIM/../../mounts/fourier-dock.vue" "$TREE/slim/mounts/fourier-dock.vue"
cp "$SLIM/group-dock.vue" "$TREE/slim/mounts/group-dock.vue"
cp "$SLIM/tip-dock.vue" "$TREE/slim/mounts/tip-dock.vue"
cp "$SLIM"/../../second/mounts/*.vue "$TREE/slim/mounts/"
cp "$SLIM"/../../round3/mounts/*.vue "$TREE/slim/mounts/"
cd "$TREE"
node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
