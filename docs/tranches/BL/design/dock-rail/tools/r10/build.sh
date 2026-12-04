#!/usr/bin/env bash
# build.sh (round 10, a copy of the round-9 critic's, itself the round-8 critic's copy of tools/r8/build.sh) <tree-dir> <r6|r4|rim|c>: (rim is r4's page with its rim mount alone, for atlas's line; c is the
# round-3 critic's page with round 4's veil mount, tools/r7/slim-c, into <tree>/slim-dist-c) a witness page into the tree: r6 is the round-6 critic's page
# (tools/r7/slim, a copy of tools/critic-r6/slim) into <tree>/slim-dist-r6; r4 is the seat's
# round-4 page (tools/r7/slim-r4, a copy of tools/r4/slim with its own Vite cache: the rim cells' crim at 3000, 3930 and 9000 px, the rail) into
# <tree>/slim-dist. Vite empties the out dir. Library source is never touched. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
if [ "$2" = r6 ]; then SRC="$HERE/slim"; KIND=slim-r6; OUT=slim-dist-r6; elif [ "$2" = c ]; then SRC="$HERE/slim-c"; KIND=slim-c; OUT=slim-dist-c; else SRC="$HERE/slim-r4"; KIND=slim; OUT=slim-dist; fi
rm -rf "$TREE/$KIND"
mkdir -p "$TREE/$KIND/mounts"
cp "$SRC/index.html" "$SRC/main.ts" "$SRC/vite.slim.config.ts" "$TREE/$KIND/"
if [ "$2" = rim ]; then
    # atlas's line: the rim page alone, as its dock does not fit the other mounts
    grep -v -E '^\s*(pdock|kdock|rail|trig):' "$SRC/main.ts" > "$TREE/$KIND/main.ts"
    cp "$SRC/mounts/crim.vue" "$TREE/$KIND/mounts/"
else
    cp "$SRC"/mounts/*.vue "$TREE/$KIND/mounts/"
fi
cd "$TREE" && SLIM_OUT="$OUT" node node_modules/vite/bin/vite.js build --config "$KIND/vite.slim.config.ts" --logLevel warn
echo "built: $TREE/$OUT"
