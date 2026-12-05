#!/usr/bin/env bash
# build.sh <tree>: copies the witness page into trees/<tree>/slim and builds it into
# trees/<tree>/slim-dist. Library source is never touched. Run under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
TREE="$L/trees/$1"
test -f "$TREE/package.json"
rm -rf "$TREE/slim" && mkdir -p "$TREE/slim/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/mounts/*.vue "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
