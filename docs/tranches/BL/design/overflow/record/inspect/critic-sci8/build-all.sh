#!/usr/bin/env bash
# build-all.sh <tree>: in <tree> (a git archive of the tag v11.1.1 without docs/, its own git
# root, node_modules linked to the main checkout, dist-*/ and *.log in its .gitignore), builds
# dist-base, dist-v11 (cure-v11.patch) and dist-v12 (cure.patch), each with eight witness
# pages: the seven of the record, unchanged (/sci.html, /sci4.html, /sci9.html, /crit5.html,
# /crit6.html, /v11.html, /crit7.html), and this critic's /crit8.html. Then it prints each
# dist's wrapper class and row binding, compares dist-v11 with dist-v12
# (../../../tools/plans/v10/same-dist.mjs), and checks that the tree's diff of src and tests
# at v12 is cure.patch. The tree is left at v12. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
V8="$OVF/tools/plans/v8"; V9="$OVF/tools/plans/v9"; V10="$OVF/tools/plans/v10"; V11="$OVF/tools/plans/v11"
C4="$OVF/record/inspect/critic-sci4"; C5="$OVF/record/inspect/critic-sci5"; C6="$OVF/record/inspect/critic-sci6"; C7="$OVF/record/inspect/critic-sci7"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
grep -qx 'dist-\*/' "$TREE/.gitignore" || { echo "dist-*/ missing from $TREE/.gitignore" >&2; exit 2; }
mkdir -p "$TREE/demo/__sci" "$TREE/demo/__sci4" "$TREE/demo/__sci9" "$TREE/demo/__crit5" "$TREE/demo/__crit6" "$TREE/demo/__v11" "$TREE/demo/__crit7" "$TREE/demo/__crit8"
cp "$V8/main.ts" "$V8/Witness.vue" "$TREE/demo/__sci/"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$V9/main.ts" "$V9/V9.vue" "$TREE/demo/__sci9/"
cp "$C5/main.ts" "$C5/Crit5.vue" "$C5/MixedBody.vue" "$TREE/demo/__crit5/"
cp "$C6/main.ts" "$C6/Crit6.vue" "$TREE/demo/__crit6/"
cp "$V11/main.ts" "$V11/V11.vue" "$TREE/demo/__v11/"
cp "$C7/main.ts" "$C7/Crit7.vue" "$TREE/demo/__crit7/"
cp "$HERE/main.ts" "$HERE/Crit8.vue" "$TREE/demo/__crit8/"
cp "$V8/sci.html" "$C4/sci4.html" "$V9/sci9.html" "$C5/crit5.html" "$C6/crit6.html" "$V11/v11.html" "$C7/crit7.html" "$HERE/crit8.html" "$HERE/vite.crit8.config.ts" "$TREE/"
cd "$TREE"
reset() { git reset -q; git checkout -q -- src tests; rm -f src/components/tabs/composables/useStripOverflow.ts; }
build() { node node_modules/vite/bin/vite.js build --config vite.crit8.config.ts --outDir "$1" --emptyOutDir > "build-$1.log" 2>&1; echo "built $1"; }
reset; build dist-base
git apply "$OVF/cure-v11.patch"; git add -N src/components/tabs/composables/useStripOverflow.ts; build dist-v11
reset; git apply "$OVF/cure.patch"; git add -N src/components/tabs/composables/useStripOverflow.ts; build dist-v12
git diff -- src tests | grep -vE '^index ' > "$TREE/v12.diff"; grep -vE '^index ' "$OVF/cure.patch" | diff -q - "$TREE/v12.diff" && echo "tree diff = cure.patch"
for d in dist-base dist-v11 dist-v12; do printf '%s: ' "$d"; grep -rhoE 'min-h-0( min-w-0)? overflow-(y-clip|hidden|clip)' "$d/assets" | sort -u | tr '\n' ' '; grep -rhoE "gridTemplateRows:[^}]{0,50}" "$d/assets" | sort -u | tr '\n' ' '; echo; done
echo "== dist-v11 dist-v12"; node "$V10/same-dist.mjs" dist-v11 dist-v12
