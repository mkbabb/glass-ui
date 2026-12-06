#!/usr/bin/env bash
# build.sh <tree>...: the critic page (tools/crit-r2/w) into each tree's w-dist from the tree's own src,
# one guarded run per tree. The page is copied into <tree>/w-src.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/tools/crit-r2/w/." "$T/w-src/"
  ~/.claude/guard/guarded --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -6; echo "$t rc=${PIPESTATUS[0]}"
done
