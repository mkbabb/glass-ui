#!/usr/bin/env bash
# build.sh <tree-dir>: the round-5 critic's witness page (tools/critic-r5/slim) into
# <tree>/slim-dist-cr5 (vite empties it). Library source is never touched. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim-cr5"
mkdir -p "$TREE/slim-cr5/mounts"
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim-cr5/"
cp "$HERE"/slim/mounts/*.vue "$TREE/slim-cr5/mounts/"
cd "$TREE" && SLIM_OUT=slim-dist-cr5 node node_modules/vite/bin/vite.js build --config slim-cr5/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist-cr5"
