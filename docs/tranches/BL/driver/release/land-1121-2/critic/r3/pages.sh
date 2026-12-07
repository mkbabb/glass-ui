#!/bin/bash
# Build the critic's round-3 page over the critic tree's two branches: base (round 2's
# head, c19ea82d7 without docs) to cpage-r2-dist, landed (round 3's head) to cpage-head-dist.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic3
test -d "$T/.git"
cd "$T"
for pair in base:cpage-r2-dist landed:cpage-head-dist; do
  br=${pair%%:*}; out=${pair#*:}
  git -C "$T" checkout -q "$br"
  rm -rf "$T/cpage"; cp -R /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r3/page "$T/cpage"
  PAGE_OUT="$out" node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn
done
git -C "$T" checkout -q landed
ls -d "$T"/cpage-*-dist
