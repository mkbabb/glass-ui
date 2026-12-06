#!/usr/bin/env bash
# build.sh <tree>... (round 4): the witness page (tools/r4/slim: the round-3 critic's page, with the strip's
# middle hold and fourier's header) into each tree's slim-dist-r4, from the tree's own source, each a guarded run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-r4" && mkdir -p "$T/slim-r4" && cp -R "$L/tools/r4/slim/." "$T/slim-r4/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-r4/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
