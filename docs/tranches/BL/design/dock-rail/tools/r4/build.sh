#!/usr/bin/env bash
# build.sh <tree-dir> <slim|slim-c>: a witness page into <tree>/slim-dist (the seat's page,
# tools/r4/slim) or <tree>/slim-dist-c (the critic's round-3 page with this round's veil
# mount, tools/r4/slim-c). Vite empties the out dir. Library source is never touched. Run it
# under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
KIND="${2:-slim}"
OUT="slim-dist"; [ "$KIND" = slim-c ] && OUT="slim-dist-c"
rm -rf "$TREE/$KIND"
mkdir -p "$TREE/$KIND/mounts"
cp "$HERE/$KIND/index.html" "$HERE/$KIND/main.ts" "$HERE/$KIND/vite.slim.config.ts" "$TREE/$KIND/"
cp "$HERE/$KIND"/mounts/*.vue "$TREE/$KIND/mounts/"
cd "$TREE" && SLIM_OUT="$OUT" node node_modules/vite/bin/vite.js build --config "$KIND/vite.slim.config.ts" --logLevel warn
echo "built: $TREE/$OUT"
