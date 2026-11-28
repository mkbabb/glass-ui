#!/usr/bin/env bash
# build-all.sh <tree>: in <tree> (a git archive of release/11.1.1, its own git root,
# node_modules linked to the main checkout), builds dist-base, then dist-v8 (cure-v8.patch)
# and dist-v9 (cure.patch), each with three witness pages: /sci4.html (the fifth critic's,
# unchanged), /sci9.html (the build seat's v9 page, unchanged) and /crit5.html (this page).
# The dists are added to the tree's .gitignore so that Tailwind does not scan one build's
# output into the next. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
C4="$OVF/record/inspect/critic-sci4"
V9="$OVF/tools/plans/v9"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
grep -qx 'dist-\*/' "$TREE/.gitignore" || printf '%s\n' 'dist-*/' >> "$TREE/.gitignore"
mkdir -p "$TREE/demo/__sci4" "$TREE/demo/__sci9" "$TREE/demo/__crit5"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$V9/main.ts" "$V9/V9.vue" "$TREE/demo/__sci9/"
cp "$HERE/main.ts" "$HERE/Crit5.vue" "$HERE/MixedBody.vue" "$TREE/demo/__crit5/"
cp "$C4/sci4.html" "$V9/sci9.html" "$HERE/crit5.html" "$HERE/vite.crit5.config.ts" "$TREE/"
cd "$TREE"
reset() { git reset -q; git checkout -q -- src tests; rm -f src/components/tabs/composables/useStripOverflow.ts; }
build() { node node_modules/vite/bin/vite.js build --config vite.crit5.config.ts --outDir "$1" --emptyOutDir > "build-$1.log" 2>&1; echo "built $1"; }
reset; build dist-base
git apply "$OVF/cure-v8.patch"; build dist-v8
reset; git apply "$OVF/cure.patch"; git add -N src/components/tabs/composables/useStripOverflow.ts; build dist-v9
for d in dist-base dist-v8 dist-v9; do printf '%s: ' "$d"; grep -rhoE 'min-h-0( min-w-0)? overflow-(y-clip|hidden)' "$d/assets" | sort -u | tr '\n' ' '; echo; done
