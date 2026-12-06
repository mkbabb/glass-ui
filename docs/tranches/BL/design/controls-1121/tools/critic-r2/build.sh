#!/usr/bin/env bash
# build.sh <tree>...: the round-2 critic's witness page (tools/critic-r2/w) into each tree's w-dist, one guarded light run each.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/tools/critic-r2/w/." "$T/w-src/"
  echo "$(date +%T) build $t"
  ~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
