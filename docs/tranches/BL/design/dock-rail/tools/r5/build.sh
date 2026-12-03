#!/usr/bin/env bash
# build.sh <tree-dir> <slim|slim-c|slim-r5>: a witness page into <tree>/slim-dist,
# slim-dist-c or slim-dist-r5 (vite empties it). slim and slim-c are round 4's pages
# (tools/r4/slim, tools/r4/slim-c); slim-r5 is this round's (tools/r5/slim). Each build
# keeps its own Vite cache in the tree (.vite-slim), never node_modules/.vite, which the
# link shares with the main checkout. Library source is never touched. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
KIND="$2"
case "$KIND" in
    slim) SRC="$HERE/../r4/slim"; OUT=slim-dist ;;
    slim-c) SRC="$HERE/../r4/slim-c"; OUT=slim-dist-c ;;
    slim-r5) SRC="$HERE/slim"; OUT=slim-dist-r5 ;;
    *) echo "unknown page: $KIND"; exit 1 ;;
esac
rm -rf "$TREE/$KIND"
mkdir -p "$TREE/$KIND/mounts"
cp "$SRC/index.html" "$SRC/main.ts" "$TREE/$KIND/"
cp "$SRC"/mounts/*.vue "$TREE/$KIND/mounts/"
sed 's#    base: "/slim/",#    base: "/slim/",\n    cacheDir: resolve(tree, ".vite-slim"),#' "$SRC/vite.slim.config.ts" > "$TREE/$KIND/vite.slim.config.ts"
grep -q 'cacheDir: resolve(tree, ".vite-slim")' "$TREE/$KIND/vite.slim.config.ts"
cd "$TREE" && SLIM_OUT="$OUT" node node_modules/vite/bin/vite.js build --config "$KIND/vite.slim.config.ts" --logLevel warn
echo "built: $TREE/$OUT"
