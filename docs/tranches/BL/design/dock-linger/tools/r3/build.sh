#!/usr/bin/env bash
# build.sh <treeDir>: copy the round-3 witness page into <tree>/slim and build it from the
# tree's own src into <tree>/slim-dist. Run under guarded.
set -euo pipefail
HERE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/tools/r3/slim
TREE="$1"
test -d "$TREE/src"; test -L "$TREE/node_modules"
mkdir -p "$TREE/slim/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE/mounts/witness.vue" "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
