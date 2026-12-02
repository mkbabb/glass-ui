#!/usr/bin/env bash
# build-witness.sh <tree> <work> [<page-dir>] [<out>]
#
# Builds a witness page against a tree's library source without writing into the tree:
# the page (default tools/harness; the critic's is tools/critic-r1/harness) is copied
# into <work>/page/, its stylesheet pointed at <tree>/src by absolute path, and built with
# the tree's Vite into <out> (default <work>/dist-safari). <work> must not exist, so a
# build never replaces or deletes an earlier one. Unminified, so a stack names the
# dock's measure functions. Run under the guard:
#   ~/.claude/guard/guarded --timeout 15 -- tools/build-witness.sh trees/r2-cure trees/w2-cure
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
WORK="$2"
PAGE="${3:-$HERE/harness}"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
[ ! -e "$WORK" ] || { echo "exists, not replaced: $WORK" >&2; exit 2; }
mkdir -p "$WORK/page"
WORK="$(cd "$WORK" && pwd)"
OUT="${4:-$WORK/dist-safari}"
cp "$PAGE"/*.vue "$PAGE"/*.css "$PAGE"/index.html "$PAGE"/main.ts "$WORK/page/"
for css in "$WORK"/page/*.css; do
    sed -i '' -e "s|@TREE@|$TREE|g" -e "s|\"\\.\\./\\.\\./src/|\"$TREE/src/|g" "$css"
done
cat > "$WORK/page/vite.config.ts" <<EOF
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
    root: "$WORK/page",
    base: "/",
    resolve: { alias: { "@glass": "$TREE/src" } },
    plugins: [tailwindcss(), vue()],
    build: { outDir: "$OUT", emptyOutDir: false, minify: false, sourcemap: false },
});
EOF
echo "tree: $TREE ($(git -C "$TREE" log --oneline -1)); page: $PAGE" > "$WORK/BUILT-FROM"
git -C "$TREE" diff --stat >> "$WORK/BUILT-FROM"
node "$TREE/node_modules/vite/bin/vite.js" build --config "$WORK/page/vite.config.ts"
echo "built: $OUT"
