#!/usr/bin/env bash
# build.sh <ref> <out-name>: builds the witness page on the tree at <ref> into tools/out/<out-name>.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
REF=$1; NAME=$2
git -C "$T" checkout -q "$REF"
rm -rf "$T/t17w" && cp -R "$D/tools/witness" "$T/t17w"
T17_TREE=$T T17_OUT=$D/tools/out/$NAME \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config "$D/tools/vite.witness.config.ts"
rm -rf "$T/t17w"
echo "built $NAME at $(git -C "$T" rev-parse --short HEAD)"
