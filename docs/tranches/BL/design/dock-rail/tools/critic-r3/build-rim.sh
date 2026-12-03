#!/usr/bin/env bash
# build-rim.sh <tree-dir>: the critic's two rim pages alone (crim, arim) into
# <tree>/${SLIM_OUT:-slim-dist}, for atlas's line, whose dock the other mounts do not fit.
# Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
mkdir -p "$TREE/slim/mounts"
rm -f "$TREE"/slim/mounts/*.vue
cp "$HERE/slim/index.html" "$HERE/slim/vite.slim.config.ts" "$TREE/slim/"
grep -v -E '^\s*(pdock|mdock|kdock|trig):' "$HERE/slim/main.ts" > "$TREE/slim/main.ts"
cp "$HERE/slim/mounts/crim.vue" "$HERE/slim/mounts/arim.vue" "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/${SLIM_OUT:-slim-dist}"
