#!/usr/bin/env bash
# build.sh <branch>...: the round 4 critic's witness page (critic-r4/w: the seat's tools/w plus c4.vue)
# built from trees/crit3 at each branch into trees/crit3/w-dist-<branch>. Each build is its own guarded
# light run. The branch is switched with git -C on the tree's checked absolute path only.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T=$L/trees/crit3
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
  git -C "$T" checkout -q "$b"
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/critic-r4/w/." "$T/w-src/"
  echo "$(date +%T) build $b"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
  rm -rf "$T/w-dist-$b" && mv "$T/w-dist" "$T/w-dist-$b"
done
git -C "$T" checkout -q cure4
echo "$(date +%T) builds done"
