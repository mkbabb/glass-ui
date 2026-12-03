#!/usr/bin/env bash
# build.sh <tree-dir>: round 3's witness page into <tree>/slim-dist (vite empties it).
# Library source is never touched.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
mkdir -p "$TREE/slim/mounts"
rm -f "$TREE"/slim/mounts/*.vue
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/slim/mounts/*.vue "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
