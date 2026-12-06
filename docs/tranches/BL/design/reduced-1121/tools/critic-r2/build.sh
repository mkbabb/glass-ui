#!/usr/bin/env bash
# build.sh <tree>...: the critic's round-2 witness page (tools/critic-r2/slim: the lane's round-2 page with the
# critic's mounts) into each tree's slim-dist-c2, from the tree's own source, each a guarded light run.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-c2" && mkdir -p "$T/slim-c2" && cp -R "$L/tools/critic-r2/slim/." "$T/slim-c2/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-c2/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
