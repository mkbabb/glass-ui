#!/usr/bin/env bash
# build.sh <tree>...: round 3's witness page (tools/r3/slim: the round-2 critic's page and mounts, with round 3's
# two) into each tree's slim-dist-r3, from the tree's own source, each a guarded light run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-r3" && mkdir -p "$T/slim-r3" && cp -R "$L/tools/r3/slim/." "$T/slim-r3/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-r3/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
