#!/usr/bin/env bash
# build.sh <rev> <label>: the lane's witness page (tools/w) with every round's mounts and this critic's
# (readings/critic-r4/mounts), built over trees/c4 checked out at <rev> (v1121, c3-rows or c4-rows) into
# trees/c4/w-<label>. One guarded light run. The tree goes back to c4-rows.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c4
REV=$1; L=$2
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c4-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
trap 'git -C "$T" checkout -q -f c4-rows' EXIT
git -C "$T" checkout -q -f "$REV"
mkdir -p "$T/w-src" && cp -R "$D/tools/w/." "$T/w-src/"
cp "$D/readings/critic-r2/mounts/"*.vue "$D/tools/r3/mounts/"*.vue "$D/readings/critic-r3/mounts/"*.vue "$D/tools/r4/mounts/"*.vue "$D/readings/critic-r4/mounts/"*.vue "$T/w-src/mounts/"
sed -i '' "s#outDir: resolve(tree, \"w-dist\")#outDir: resolve(tree, \"w-$L\")#" "$T/w-src/vite.w.config.ts"
grep -q "\"w-$L\"" "$T/w-src/vite.w.config.ts"
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel error" 2>&1 | grep -v ARMED | tail -5 || true
ls "$T/w-$L" | head -3
echo "$(date +%T) built w-$L over $REV ($(git -C "$T" rev-parse --short HEAD))"
