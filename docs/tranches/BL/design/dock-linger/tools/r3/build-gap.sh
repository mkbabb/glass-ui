#!/usr/bin/env bash
# build-gap.sh <treeDir>: the gap page (Views placed 24 px off the dock) into <tree>/slim-gap-dist.
set -euo pipefail
HERE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/tools/r3/slim-gap
TREE="$1"
test -d "$TREE/src"; test -L "$TREE/node_modules"
mkdir -p "$TREE/slim-gap/mounts"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim-gap/"
cp "$HERE/mounts/witness.vue" "$TREE/slim-gap/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim-gap/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-gap-dist"
