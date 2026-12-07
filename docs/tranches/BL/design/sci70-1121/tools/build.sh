#!/usr/bin/env bash
# build.sh <branch>...: tools/w (the witness page) into trees/t/w-dist-<branch>, each branch checked
# out in the lane's one tree and built from its own source in a guarded light run. The page is
# copied into the tree's w-src; library source is never touched.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121
T="$L/trees/t"
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
  git -C "$T" checkout -q "$b"
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/tools/w/." "$T/w-src/"
  echo "$(date +%T) build $b @ $(git -C "$T" rev-parse --short HEAD)"
  set +e
  $G --light --timeout 15 -- bash -c "cd '$T' && W_OUT='w-dist-$b' node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
  echo "rc=${PIPESTATUS[0]}"
  set -e
done
git -C "$T" checkout -q cure
echo "$(date +%T) builds done"
