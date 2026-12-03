#!/usr/bin/env bash
# build-witness.sh <tree> <out>
#
# Builds the witness page (tools/critic-r5/harness: the round-4 critic's, with start and v added to Intent.vue) against a tree's library source without writing into the tree: the page
# is copied into <out>/page/, its stylesheet pointed at <tree>/src by absolute path, and built with the tree's Vite
# into <out>/dist. <out> must not exist, so a build never replaces an earlier one. Unminified. Run under the guard:
#   ~/.claude/guard/guarded --timeout 15 -- tools/build-witness.sh trees/base trees/page-base
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
OUT="$2"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
[ ! -e "$OUT" ] || { echo "exists, not replaced: $OUT" >&2; exit 2; }
mkdir -p "$OUT/page"
OUT="$(cd "$OUT" && pwd)"
cp "$HERE"/harness/*.vue "$HERE"/harness/*.css "$HERE"/harness/index.html "$HERE"/harness/main.ts "$OUT/page/"
sed -i '' -e "s|@TREE@|$TREE|g" "$OUT/page/harness.css"
cat > "$OUT/page/vite.config.ts" <<CFG
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
    root: "$OUT/page",
    base: "/",
    resolve: { alias: { "@glass": "$TREE/src" } },
    plugins: [tailwindcss(), vue()],
    build: { outDir: "$OUT/dist", emptyOutDir: false, minify: false, sourcemap: false },
});
CFG
{ echo "tree: $TREE ($(git -C "$TREE" log --oneline -1))"; git -C "$TREE" diff --stat; } > "$OUT/BUILT-FROM"
node "$TREE/node_modules/vite/bin/vite.js" build --config "$OUT/page/vite.config.ts"
echo "built: $OUT/dist"
