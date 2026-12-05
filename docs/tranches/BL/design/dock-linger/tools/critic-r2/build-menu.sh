#!/usr/bin/env bash
# build-menu.sh <treeDir>: the critic's menu page, from the tree's own src, into <tree>/slim-menu-dist.
set -euo pipefail
HERE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/tools/critic-r2/slim-menu
TREE="$1"
test -d "$TREE/src"; test -L "$TREE/node_modules"
mkdir -p "$TREE/slim-menu/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim-menu/"
cp "$HERE/mounts/menu.vue" "$TREE/slim-menu/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim-menu/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-menu-dist"
