#!/usr/bin/env bash
# build.sh <tree>: the critic's witness page into trees/<tree>/critic-slim, built to trees/<tree>/critic-dist.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
TREE="$L/trees/$1"
test -f "$TREE/package.json"
rm -rf "$TREE/critic-slim" && mkdir -p "$TREE/critic-slim/mounts"
cp "$L/critic/slim/index.html" "$L/critic/slim/main.ts" "$TREE/critic-slim/"
sed -e 's#outDir: resolve(tree, "slim-dist")#outDir: resolve(tree, "critic-dist")#' -e 's#base: "/slim/"#base: "/slim/"#' "$L/critic/slim/vite.slim.config.ts" > "$TREE/critic-slim/vite.slim.config.ts"
cp "$L/critic/slim/mounts/page.vue" "$TREE/critic-slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config critic-slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/critic-dist"
