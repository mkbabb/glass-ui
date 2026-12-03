#!/usr/bin/env bash
# build.sh <tree-dir> <slim-src> <out>: a witness page (tools/critic-r6/slim, round 6's page, or
# tools/r4/slim-c, round 4's seat-cell page) into <tree>/<out>. Library source is never touched.
# Run it under guarded.
set -euo pipefail
TREE="$(cd "$1" && pwd)"; SRC="$(cd "$2" && pwd)"; OUT="$3"
rm -rf "$TREE/src-$OUT"
mkdir -p "$TREE/src-$OUT/mounts"
cp "$SRC/index.html" "$SRC/main.ts" "$SRC/vite.slim.config.ts" "$TREE/src-$OUT/"
cp "$SRC"/mounts/*.vue "$TREE/src-$OUT/mounts/"
cd "$TREE" && SLIM_OUT="$OUT" node node_modules/vite/bin/vite.js build --config "src-$OUT/vite.slim.config.ts" --logLevel warn
echo "built: $TREE/$OUT"
