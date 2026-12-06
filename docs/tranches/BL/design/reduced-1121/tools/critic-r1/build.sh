#!/usr/bin/env bash
# build.sh <tree>...: the critic's witness page (tools/critic-r1/slim) into each tree's slim-dist-c1, from the
# tree's own source, each its own guarded light run. The page is copied into <tree>/slim-c1 and built there.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-c1" && mkdir -p "$T/slim-c1" && cp -R "$L/tools/critic-r1/slim/." "$T/slim-c1/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-c1/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
