#!/usr/bin/env bash
# build.sh <tree>...: tools/w (the witness page, with round 5's mount r5.vue) into each named tree's
# w-dist, from the tree's own source, each its own guarded light run. The page source is copied over the
# tree's w-src (nothing is removed); vite empties w-dist itself before it writes.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  mkdir -p "$T/w-src" && cp -R "$L/tools/w/." "$T/w-src/"
  echo "$(date +%T) build $t at $(git -C "$T" rev-parse --short HEAD)"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
