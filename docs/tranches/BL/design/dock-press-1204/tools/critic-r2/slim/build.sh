#!/usr/bin/env bash
# build.sh <tree-dir>: copies the press pages into <tree>/slim and builds them into
# <tree>/slim-dist. Library source is never touched. Run under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim" && mkdir -p "$TREE/slim/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/mounts/*.vue "$HERE"/mounts/*.ts "$TREE/slim/mounts/"
cd "$TREE"
node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
