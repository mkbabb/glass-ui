#!/usr/bin/env bash
# build.sh <tree>...: tools/slim (the witness page, one mount per cell) into each named tree's slim-dist-r11,
# from the tree's own source, each its own guarded light run. Library source is never touched; the page is
# copied into <tree>/slim-r11 and built there.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
for t in "$@"; do
  T="$L/trees/$t"
  [ -d "$T/.git" ] || { echo "no tree $t"; continue; }
  rm -rf "$T/slim-r11" && mkdir -p "$T/slim-r11" && cp -R "$L/tools/slim/." "$T/slim-r11/"
  echo "$(date +%T) build $t"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config slim-r11/vite.slim.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
