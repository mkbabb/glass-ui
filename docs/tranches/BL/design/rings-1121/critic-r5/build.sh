#!/usr/bin/env bash
# build.sh <branch>...: critic-r5/w built from trees/crit3 at each branch into trees/crit3/w-dist-<branch>.
# The branch is switched with git -C on the tree's checked absolute path only. Each build a guarded light run.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T=$L/trees/crit3
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
  git -C "$T" checkout -q "$b"
  mkdir -p "$T/w-src5" && cp -R "$L/critic-r5/w/." "$T/w-src5/"
  echo "$(date +%T) build $b at $(git -C "$T" rev-parse --short HEAD)"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src5/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
  [ -e "$T/w-dist-$b" ] && { echo "w-dist-$b exists"; exit 1; }
  mv "$T/w-dist" "$T/w-dist-$b"
done
echo "$(date +%T) builds done"
