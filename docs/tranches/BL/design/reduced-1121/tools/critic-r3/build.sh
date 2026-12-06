#!/usr/bin/env bash
# build.sh <tree>...: the round-3 critic's page (tools/critic-r3/slim: round 3's page with c3-strip and c3-overlap)
# into each tree's slim-dist-c3, from the tree's own source, each a guarded light run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-c3" && mkdir -p "$T/slim-c3" && cp -R "$L/tools/critic-r3/slim/." "$T/slim-c3/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-c3/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
