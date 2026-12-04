#!/usr/bin/env bash
# build.sh <tree-dir>: the capsule's witness page (tools/slim) into <tree>/slim-dist, from the
# tree's own source. Vite empties the out dir. Library source is never touched. Run under guarded.
set -euo pipefail
HERE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot/tools/critic-r2
TREE="$(cd "$1" && pwd)"
test -f "$TREE/package.json"
rm -rf "$TREE/slim"
mkdir -p "$TREE/slim/mounts"
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE/slim/mounts/"*.vue "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
