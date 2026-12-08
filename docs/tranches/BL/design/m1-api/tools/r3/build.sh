#!/usr/bin/env bash
# build.sh <rev> <label>: the lane's witness page (tools/w), the round-2 critic's mounts (readings/critic-r2/mounts)
# and this round's (tools/r3/mounts), built over trees/r1 checked out at <rev> into trees/r1/w-<label>; the tree
# goes back to the branch it was on. One guarded light run. Nothing is removed by hand: w-src is copied over in
# place, and vite empties w-<label> (its outDir) as it builds.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
REV=$1; L=$2
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
grep -qx "/w-\*" "$T/.git/info/exclude" || echo "/w-*" >> "$T/.git/info/exclude"
BR=$(git -C "$T" branch --show-current)
trap 'git -C "$T" checkout -q -f "$BR"' EXIT
git -C "$T" checkout -q -f "$REV"
mkdir -p "$T/w-src" && cp -R "$D/tools/w/." "$T/w-src/" && cp "$D/readings/critic-r2/mounts/"*.vue "$D/tools/r3/mounts/"*.vue "$T/w-src/mounts/"
sed -i '' "s#outDir: resolve(tree, \"w-dist\")#outDir: resolve(tree, \"w-$L\")#" "$T/w-src/vite.w.config.ts"
grep -q "\"w-$L\"" "$T/w-src/vite.w.config.ts" || { echo "outDir not set"; exit 1; }
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel error" 2>&1 | grep -v ARMED | tail -5 || true
echo "$(date +%T) built w-$L over $REV ($(git -C "$T" rev-parse --short HEAD))"
