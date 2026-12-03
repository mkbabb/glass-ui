#!/usr/bin/env bash
# build.sh <tree-dir>: the critic's witness page into <tree>/slim-dist (the seat's slim build,
# with the critic's mounts). Library source is never touched.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
mkdir -p "$TREE/slim/mounts"
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/slim/mounts/*.vue "$TREE/slim/mounts/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
