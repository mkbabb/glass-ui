#!/usr/bin/env bash
# build.sh <treeName>...: the round-6 page (tools/critic-r6/slim, r6.vue) into trees/<name>/slim, built
# from that tree's own src into trees/<name>/slim-dist. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
HERE=$L/tools/critic-r6/slim
for N in "$@"; do
  T=$L/trees/$N
  test -d "$T/src"; test -L "$T/node_modules"
  rm -rf "${T:?}/slim"; mkdir -p "$T/slim/mounts"
  cp "$HERE/index.html" "$HERE/main.ts" "$HERE/vite.slim.config.ts" "$T/slim/"
  cp "$HERE/mounts/r6.vue" "$T/slim/mounts/"
  cd "$T" && node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn
  echo "built: $T/slim-dist"
done
