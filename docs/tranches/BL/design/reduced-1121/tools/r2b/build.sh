#!/usr/bin/env bash
# build.sh <tree>...: round 2s witness page (tools/r2b/slim) into each tree's slim-dist-r2b, from the
# tree's own source, each its own guarded light run. The page is copied into <tree>/slim-r2b and built there.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-r2b" && mkdir -p "$T/slim-r2b" && cp -R "$L/tools/r2b/slim/." "$T/slim-r2b/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-r2b/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
