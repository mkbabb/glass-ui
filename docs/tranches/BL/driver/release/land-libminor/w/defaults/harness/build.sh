#!/bin/bash
# build.sh <label>: the scenes page over the tree's own source, into trees/out/<label>.
set -euo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults; T=$F/trees/w
mkdir -p "$T/witness" && cp "$F"/harness/app/* "$F/harness/vite.scenes.config.ts" "$T/witness/"
cd "$T" && OUT="$F/trees/out/$1" ~/.claude/guard/guarded --timeout 15 -- node_modules/.bin/vite build --config witness/vite.scenes.config.ts
