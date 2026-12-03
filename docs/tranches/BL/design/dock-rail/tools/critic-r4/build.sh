#!/usr/bin/env bash
# build.sh <tree-dir>: the round-4 critic's witness page (tools/critic-r4/slim) into
# <tree>/slim-dist-cr4 (vite empties it). Library source is never touched. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim-cr4"
mkdir -p "$TREE/slim-cr4/mounts"
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim-cr4/"
cp "$HERE"/slim/mounts/*.vue "$TREE/slim-cr4/mounts/"
cd "$TREE" && SLIM_OUT=slim-dist-cr4 node node_modules/vite/bin/vite.js build --config slim-cr4/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist-cr4"
