#!/usr/bin/env bash
# demo-build.sh <ref> <name>: builds the demo at <ref> in trees/r1 and moves dist-demo to
# tools/out/<name> (a new name each time; nothing is removed here).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
[ -e "$D/tools/out/$2" ] && { echo "exists: $2"; exit 1; }
[ -e "$T/dist-demo" ] && { echo "a dist-demo is in the tree"; exit 1; }
git -C "$T" checkout -q -f "$1"
cd "$T" && npx vite build --config demo/vite.demo-dist.config.ts > "$D/readings/r2/demo-build-$2.txt" 2>&1
mv "$T/dist-demo" "$D/tools/out/$2"
echo "built $2 at $(git -C "$T" rev-parse --short HEAD)"
