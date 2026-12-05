#!/usr/bin/env bash
# build.sh (the round-17 critic) <tree>...: tools/critic-r17/slim (the pdock page with a site's own `style` on the dock
# and on a seat through Vue bindings) into each named tree's slim-dist-c17, from the tree's own source, each its own
# guarded light run. Library source is never touched; the page is copied into <tree>/slim-c17 and built there.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-c17" && mkdir -p "$T/slim-c17/mounts" && cp "$L/tools/critic-r17/slim/index.html" "$L/tools/critic-r17/slim/main.ts" "$L/tools/critic-r17/slim/vite.slim.config.ts" "$T/slim-c17/" && cp "$L/tools/critic-r17/slim/mounts/pdock.vue" "$T/slim-c17/mounts/"
  echo "$(date +%T) build $t c17"
  $G --light --timeout 15 -- bash -c "cd '$T' && SLIM_OUT=slim-dist-c17 node node_modules/vite/bin/vite.js build --config slim-c17/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
