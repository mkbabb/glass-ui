#!/usr/bin/env bash
# build.sh <tree> <outdir>: copies three witness pages into <tree> and builds the demo with
# them as extra entries: /sci.html (v8's page, ../v8/Witness.vue), /sci4.html (the fifth
# critic's page, record/inspect/critic-sci4/Sci4.vue, unchanged) and /sci9.html (V9.vue).
# The tree must be its own git root (see ../../build-tree.sh). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
V8="$HERE/../v8"
C4="$HERE/../../../record/inspect/critic-sci4"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
mkdir -p "$TREE/demo/__sci" "$TREE/demo/__sci4" "$TREE/demo/__sci9"
cp "$V8/main.ts" "$V8/Witness.vue" "$TREE/demo/__sci/"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$HERE/main.ts" "$HERE/V9.vue" "$TREE/demo/__sci9/"
cp "$V8/sci.html" "$C4/sci4.html" "$HERE/sci9.html" "$HERE/vite.v9.config.ts" "$TREE/"
cd "$TREE"
node node_modules/vite/bin/vite.js build --config vite.v9.config.ts --outDir "$2" --emptyOutDir
echo "built: $TREE/$2"
