#!/usr/bin/env bash
# r1page.sh <tree>...: the dock lane's round-1 witness page (separators, tab gap, ring,
# data-reserve, the coarse floor, the frame tap) built over trees/stack/ref-<tree>'s src into
# ref-<tree>/r1page-dist, beside build-pages.sh's pages. Run after build-pages.sh made the
# export; a rebuild replaces the page and its build.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/r1/page
for name in "$@"; do
  out="$S/ref-$name"
  [ -d "$out/src" ] || { echo "no export $out"; exit 1; }
  rm -rf -- "$out/r1page" "$out/r1page-dist"; mkdir -p "$out/r1page/mounts"
  cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$out/r1page/"
  cp "$P/mounts/cells.vue" "$out/r1page/mounts/"
  ( cd "$out" && PAGE_OUT=r1page-dist node node_modules/vite/bin/vite.js build --config r1page/vite.page.config.ts --logLevel error ) 2>&1 | grep -v -e WARNING -e '^$' || true
  [ -f "$out/r1page-dist/index.html" ] || { echo "no build: $name"; exit 1; }
  echo "built ref-$name/r1page-dist"
done
