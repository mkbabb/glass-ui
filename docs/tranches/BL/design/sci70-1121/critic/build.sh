#!/usr/bin/env bash
# build.sh <branch>...: the lane's witness page (tools/w) built in the critic's tree from each branch's own
# source, into trees/c/w-dist-<branch>. Leaves the tree on cure.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121
C="$L/trees/c"
[ -d "$C/.git" ] || { echo "no tree"; exit 1; }
grep -q '^w-src/' "$C/.git/info/exclude" || printf 'w-src/\nw-dist-*/\n.vite-w/\n' >> "$C/.git/info/exclude"
for b in "$@"; do
  git -C "$C" checkout -q "$b"
  rm -rf "$C/w-src" && mkdir -p "$C/w-src" && cp -R "$L/tools/w/." "$C/w-src/"
  echo "$(date +%T) build $b @ $(git -C "$C" rev-parse --short HEAD)"
  (cd "$C" && W_OUT="w-dist-$b" node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel warn 2>&1 | tail -5)
done
git -C "$C" checkout -q cure
echo "$(date +%T) builds done"
