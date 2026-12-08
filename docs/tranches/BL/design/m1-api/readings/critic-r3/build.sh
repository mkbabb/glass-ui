#!/usr/bin/env bash
# build.sh <base|cure>: the lane's witness page (tools/w), the lane's and the round-2 critic's mounts and this round's
# (readings/critic-r3/mounts), built over trees/c3 with src/ and demo/ at v1121 (base) or c3-rows (cure), into
# trees/c3/w-<label>. One guarded light run. The tree goes back to c3-rows.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c3
L=$1
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c3-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
mkdir -p "$T/w-src"
cp -R "$D/tools/w/." "$T/w-src/"
cp "$D/readings/critic-r2/mounts/"*.vue "$D/tools/r3/mounts/"*.vue "$D/readings/critic-r3/mounts/"*.vue "$T/w-src/mounts/"
sed -i '' "s#outDir: resolve(tree, \"w-dist\")#outDir: resolve(tree, \"w-$L\")#" "$T/w-src/vite.w.config.ts"
grep -q "\"w-$L\"" "$T/w-src/vite.w.config.ts"
trap 'git -C "$T" checkout -q -f c3-rows' EXIT
if [ "$L" = base ]; then
  git -C "$T" checkout -q v1121 -- src demo
  git -C "$T" diff --name-only --diff-filter=A v1121 c3-rows -- src demo | (cd "$T" && xargs /bin/rm -f --)
fi
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config w-src/vite.w.config.ts --logLevel error" 2>&1 | grep -v ARMED | tail -5 || true
ls "$T/w-$L" | head -3
echo "$(date +%T) built w-$L"
