#!/usr/bin/env bash
# build.sh <ref> <name>: builds the substrate harness at <ref> into tools/out/<name>.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
[ -e "$D/tools/out/$2" ] && { echo "exists: $2"; exit 1; }
git -C "$T" checkout -q -f "$1"
L3_TREE=$T L3_OUT=$D/tools/out/$2 /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config "$D/tools/l3/vite.l3.config.ts"
echo "built $2 at $(git -C "$T" rev-parse --short HEAD)"
