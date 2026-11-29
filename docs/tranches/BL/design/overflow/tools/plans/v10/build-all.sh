#!/usr/bin/env bash
# build-all.sh <tree>: in <tree> (a git archive of release/11.1.1 without docs/ and
# tests-visual/, its own git root, node_modules linked to the main checkout), builds
# dist-base, dist-v8 (cure-v8.patch), dist-v9 (cure-v9.patch) and dist-v10 (cure-v10.patch),
# each with four witness pages, all unchanged from earlier rounds: /sci.html (v8's page),
# /sci4.html (the fifth critic's), /sci9.html (v9's) and /crit5.html (the sixth critic's).
# The tree's .gitignore carries dist-*/, so Tailwind does not scan one build into the next.
# Then it compares dist-v9 with dist-v10 and dist-v8 with dist-v9, file by file, with the
# content hashes taken out (same-dist.mjs). Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
V8="$OVF/tools/plans/v8"; V9="$OVF/tools/plans/v9"
C4="$OVF/record/inspect/critic-sci4"; C5="$OVF/record/inspect/critic-sci5"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
grep -qx 'dist-\*/' "$TREE/.gitignore" || { echo "dist-*/ missing from $TREE/.gitignore" >&2; exit 2; }
mkdir -p "$TREE/demo/__sci" "$TREE/demo/__sci4" "$TREE/demo/__sci9" "$TREE/demo/__crit5"
cp "$V8/main.ts" "$V8/Witness.vue" "$TREE/demo/__sci/"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$V9/main.ts" "$V9/V9.vue" "$TREE/demo/__sci9/"
cp "$C5/main.ts" "$C5/Crit5.vue" "$C5/MixedBody.vue" "$TREE/demo/__crit5/"
cp "$V8/sci.html" "$C4/sci4.html" "$V9/sci9.html" "$C5/crit5.html" "$HERE/vite.v10.config.ts" "$TREE/"
cd "$TREE"
reset() { git reset -q; git checkout -q -- src tests; rm -f src/components/tabs/composables/useStripOverflow.ts; }
build() { node node_modules/vite/bin/vite.js build --config vite.v10.config.ts --outDir "$1" --emptyOutDir > "build-$1.log" 2>&1; echo "built $1"; }
reset; build dist-base
git apply "$OVF/cure-v8.patch"; build dist-v8
reset; git apply "$OVF/cure-v9.patch"; build dist-v9
reset; git apply "$OVF/cure-v10.patch"; git add -N src/components/tabs/composables/useStripOverflow.ts; build dist-v10
for d in dist-base dist-v8 dist-v9 dist-v10; do printf '%s: ' "$d"; grep -rhoE 'min-h-0( min-w-0)? overflow-(y-clip|hidden)' "$d/assets" | sort -u | tr '\n' ' '; echo; done
for p in "dist-v8 dist-v9" "dist-v9 dist-v10"; do echo "== $p"; node "$HERE/same-dist.mjs" $p; done
