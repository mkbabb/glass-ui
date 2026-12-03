#!/usr/bin/env bash
# build-rim.sh <tree-dir>: the critic's two rim pages alone (crim, arim) into
# <tree>/slim-dist-c, for atlas's line, whose dock the other mounts do not fit. Run it under
# guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim-c"
mkdir -p "$TREE/slim-c/mounts"
cp "$HERE/slim-c/index.html" "$HERE/slim-c/vite.slim.config.ts" "$TREE/slim-c/"
grep -v -E '^\s*(pdock|mdock|kdock|trig):' "$HERE/slim-c/main.ts" > "$TREE/slim-c/main.ts"
cp "$HERE/slim-c/mounts/crim.vue" "$HERE/slim-c/mounts/arim.vue" "$TREE/slim-c/mounts/"
cd "$TREE" && SLIM_OUT=slim-dist-c node node_modules/vite/bin/vite.js build --config slim-c/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist-c"
