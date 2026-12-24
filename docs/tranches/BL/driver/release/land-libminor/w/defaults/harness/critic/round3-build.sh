#!/bin/bash
# round3-build.sh <tag> <label>: the scenes page over the critic's tree, into trees/out/<label>.
set -euo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults; T=$F/trees/c3; test -d "$T/.git"
git -C "$T" checkout -q --detach "$1"; mkdir -p "$T/witness" && cp "$F"/harness/app/* "$F/harness/vite.scenes.config.ts" "$T/witness/"
cd "$T" && OUT="$F/trees/out/$2" node_modules/.bin/vite build --config witness/vite.scenes.config.ts
