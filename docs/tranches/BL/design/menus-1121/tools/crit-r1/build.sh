#!/usr/bin/env bash
# build.sh <tree>...: the critic's witness page (crit-r1/w, the build seat's page plus three cells) into
# each named tree's w-dist, from the tree's own source, one guarded run per tree.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/tools/crit-r1/w/." "$T/w-src/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
