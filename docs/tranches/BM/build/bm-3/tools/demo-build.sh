#!/usr/bin/env bash
# demo-build.sh <ref> <label> [config]: check out <ref> in the lane's one tree (git -C, its own
# root), build the demo dist (the tree's own demo config, or [config]), and move it to
# builds/demo-<label>. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
git -C "$T" checkout -q "$1"
CFG="${3:-demo/vite.demo-dist.config.ts}"
cd "$T"
node node_modules/vite/bin/vite.js build --config "$CFG" > "$L/readings/demo-build-$2.txt" 2>&1 || { tail -20 "$L/readings/demo-build-$2.txt"; exit 1; }
rm -rf "$L/builds/demo-$2"
mv "$T/dist-demo" "$L/builds/demo-$2"
tail -3 "$L/readings/demo-build-$2.txt"; du -sh "$L/builds/demo-$2"
