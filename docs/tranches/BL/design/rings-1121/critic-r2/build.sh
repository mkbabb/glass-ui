#!/usr/bin/env bash
# build.sh <branch>...: the critic's witness page (critic-r2/w) built from trees/crit2 at each branch,
# into trees/crit2/w-<branch>. Each build is its own guarded light run; the branch is switched with
# git -C on the tree's absolute path only.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T=$L/trees/crit2
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
for b in "$@"; do
  git -C "$T" checkout -q "$b"
  rm -rf "$T/w-src" && mkdir -p "$T/w-src" && cp -R "$L/critic-r2/w/." "$T/w-src/"
  echo "$(date +%T) build $b"
  $G --light --timeout 15 -- bash -c "cd '$T' && OUT=w-$b${SUF:-} node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn" 2>&1 | grep -v ARMED | tail -8
done
git -C "$T" checkout -q cure
echo "$(date +%T) builds done"
