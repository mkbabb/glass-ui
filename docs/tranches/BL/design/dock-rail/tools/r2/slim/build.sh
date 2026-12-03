#!/usr/bin/env bash
# build.sh <tree-dir>: copies this slim page and its mounts into <tree>/slim and builds it
# into <tree>/slim-dist (vite empties it). Library source is never touched.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
mkdir -p "$TREE/slim/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/mounts/*.vue "$TREE/slim/mounts/"
cd "$TREE"
node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
