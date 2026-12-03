#!/usr/bin/env bash
# build-rim.sh <tree-dir>: the seat's witness page's rim page alone (tools/r4/slim) into <tree>/slim-dist, for a
# tree whose other components the page's other mounts do not fit (atlas's line).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
mkdir -p "$TREE/slim/mounts"
rm -f "$TREE"/slim/mounts/*.vue
cp "$HERE/slim/index.html" "$HERE/slim/vite.slim.config.ts" "$TREE/slim/"
grep -v -E '^\s*(pdock|kdock|rail|trig):' "$HERE/slim/main.ts" > "$TREE/slim/main.ts"
cp "$HERE/slim/mounts/crim.vue" "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
