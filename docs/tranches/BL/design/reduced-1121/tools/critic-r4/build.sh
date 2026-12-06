#!/usr/bin/env bash
# critic-r4/build.sh <tree>...: tools/critic-r4/slim into each tree's slim-k4, built into slim-dist-k4 from the tree's own src, each a guarded run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121; G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"; [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-k4" && mkdir -p "$T/slim-k4" && cp -R "$L/tools/critic-r4/slim/." "$T/slim-k4/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-k4/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -6; echo "rc=${PIPESTATUS[0]}"
done
