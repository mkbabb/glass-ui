#!/usr/bin/env bash
# build.sh <tree-dir>: copies this slim page, its mounts and the carousel's cached pictures
# into <tree>/slim and builds it into <tree>/slim-dist. Library source is never touched.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
IMG="$HERE/../../../carousel/trees/.img"
rm -rf "$TREE/slim" && mkdir -p "$TREE/slim/mounts" "$TREE/slim/carousel-img"
cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$TREE/slim/"
cp "$HERE"/mounts/*.vue "$TREE/slim/mounts/"
cp "$IMG"/slide-*.webp "$TREE/slim/carousel-img/"
cd "$TREE"
node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist"
