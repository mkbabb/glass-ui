#!/usr/bin/env bash
# c2page.sh <tree>...: the dock lane's round-2 critic page (its frame cells: frametap,
# presstap, shadow) built over trees/stack/ref-<tree>'s src into ref-<tree>/c2page-dist,
# beside build-pages.sh's pages. Run after build-pages.sh made the export.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r2/page
for name in "$@"; do
  out="$S/ref-$name"
  [ -d "$out/src" ] || { echo "no export $out"; exit 1; }
  rm -rf -- "$out/c2page" "$out/c2page-dist"; mkdir -p "$out/c2page/mounts"
  cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$out/c2page/"
  cp "$P/mounts/cells.vue" "$out/c2page/mounts/"
  ( cd "$out" && PAGE_OUT=c2page-dist node node_modules/vite/bin/vite.js build --config c2page/vite.page.config.ts --logLevel error ) 2>&1 | grep -v -e WARNING -e '^$' || true
  [ -f "$out/c2page-dist/index.html" ] || { echo "no build: $name"; exit 1; }
  echo "built ref-$name/c2page-dist"
done
