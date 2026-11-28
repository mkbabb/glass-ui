#!/usr/bin/env bash
# build-all.sh <tree>: in <tree> (a git archive of release/11.1.1 without docs/ and
# tests-visual/, its own git root, node_modules linked to the main checkout, dist-*/ in its
# .gitignore), builds dist-base, dist-v8 (cure-v8.patch), dist-v9 (cure-v9.patch) and dist-v10
# (cure.patch), each with five witness pages: v8's /sci.html, the fifth critic's /sci4.html,
# v9's /sci9.html, the sixth critic's /crit5.html (all unchanged) and this critic's
# /crit6.html. Then the library build of v10 into dist/ (the published tuple, with the emitted
# utilities). Then it compares dist-v9 with dist-v10 (same-dist.mjs). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
V8="$OVF/tools/plans/v8"; V9="$OVF/tools/plans/v9"; V10="$OVF/tools/plans/v10"
C4="$OVF/record/inspect/critic-sci4"; C5="$OVF/record/inspect/critic-sci5"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
grep -qx 'dist-\*/' "$TREE/.gitignore" || { echo "dist-*/ missing from $TREE/.gitignore" >&2; exit 2; }
mkdir -p "$TREE/demo/__sci" "$TREE/demo/__sci4" "$TREE/demo/__sci9" "$TREE/demo/__crit5" "$TREE/demo/__crit6"
cp "$V8/main.ts" "$V8/Witness.vue" "$TREE/demo/__sci/"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$V9/main.ts" "$V9/V9.vue" "$TREE/demo/__sci9/"
cp "$C5/main.ts" "$C5/Crit5.vue" "$C5/MixedBody.vue" "$TREE/demo/__crit5/"
cp "$HERE/main.ts" "$HERE/Crit6.vue" "$TREE/demo/__crit6/"
cp "$V8/sci.html" "$C4/sci4.html" "$V9/sci9.html" "$C5/crit5.html" "$HERE/crit6.html" "$HERE/vite.crit6.config.ts" "$TREE/"
cd "$TREE"
reset() { git reset -q; git checkout -q -- src tests; rm -f src/components/tabs/composables/useStripOverflow.ts; }
build() { node node_modules/vite/bin/vite.js build --config vite.crit6.config.ts --outDir "$1" --emptyOutDir > "build-$1.log" 2>&1; echo "built $1"; }
reset; build dist-base
git apply "$OVF/cure-v8.patch"; build dist-v8
reset; git apply "$OVF/cure-v9.patch"; build dist-v9
reset; git apply "$OVF/cure.patch"; build dist-v10
git diff --stat -- src tests | tail -1
for d in dist-base dist-v8 dist-v9 dist-v10; do printf '%s: ' "$d"; grep -rhoE 'min-h-0( min-w-0)? overflow-(y-clip|hidden)' "$d/assets" | sort -u | tr '\n' ' '; echo; done
echo "== dist-v9 dist-v10"; node "$V10/same-dist.mjs" dist-v9 dist-v10
