#!/usr/bin/env bash
# build-all.sh <tree> [dist...]: in <tree> (a git archive of the tag v11.1.1 without docs/,
# its own git root, node_modules linked to the main checkout, dist-*/ and *.log in its
# .gitignore), builds dist-base, dist-v10 (cure-v10.patch) and dist-v11 (cure-v11.patch), or only
# the dists named, each with six witness pages, the five earlier ones unchanged: v8's
# /sci.html, the fifth critic's /sci4.html, v9's /sci9.html, the sixth critic's /crit5.html,
# the seventh critic's /crit6.html, and v11's /v11.html. Then it prints each dist's wrapper
# class and compares dist-v10 with dist-v11 file by file, content hashes taken out
# (../v10/same-dist.mjs). The tree is left at v11. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
V8="$OVF/tools/plans/v8"; V9="$OVF/tools/plans/v9"; V10="$OVF/tools/plans/v10"
C4="$OVF/record/inspect/critic-sci4"; C5="$OVF/record/inspect/critic-sci5"; C6="$OVF/record/inspect/critic-sci6"
TREE="$(cd "$1" && pwd)"; shift
WANT=("$@"); [ ${#WANT[@]} -gt 0 ] || WANT=(dist-base dist-v10 dist-v11)
[ -d "$TREE/.git" ] || { echo "$TREE is not its own git root" >&2; exit 2; }
grep -qx 'dist-\*/' "$TREE/.gitignore" || { echo "dist-*/ missing from $TREE/.gitignore" >&2; exit 2; }
mkdir -p "$TREE/demo/__sci" "$TREE/demo/__sci4" "$TREE/demo/__sci9" "$TREE/demo/__crit5" "$TREE/demo/__crit6" "$TREE/demo/__v11"
cp "$V8/main.ts" "$V8/Witness.vue" "$TREE/demo/__sci/"
cp "$C4/main.ts" "$C4/Sci4.vue" "$TREE/demo/__sci4/"
cp "$V9/main.ts" "$V9/V9.vue" "$TREE/demo/__sci9/"
cp "$C5/main.ts" "$C5/Crit5.vue" "$C5/MixedBody.vue" "$TREE/demo/__crit5/"
cp "$C6/main.ts" "$C6/Crit6.vue" "$TREE/demo/__crit6/"
cp "$HERE/main.ts" "$HERE/V11.vue" "$TREE/demo/__v11/"
cp "$V8/sci.html" "$C4/sci4.html" "$V9/sci9.html" "$C5/crit5.html" "$C6/crit6.html" "$HERE/v11.html" "$HERE/vite.v11.config.ts" "$TREE/"
cd "$TREE"
reset() { git reset -q; git checkout -q -- src tests; rm -f src/components/tabs/composables/useStripOverflow.ts; }
build() { node node_modules/vite/bin/vite.js build --config vite.v11.config.ts --outDir "$1" --emptyOutDir > "build-$1.log" 2>&1; echo "built $1"; }
has() { local x; for x in "${WANT[@]}"; do [ "$x" = "$1" ] && return 0; done; return 1; }
if has dist-base; then reset; build dist-base; fi
if has dist-v10; then reset; git apply "$OVF/cure-v10.patch"; build dist-v10; fi
reset; git apply "$OVF/cure-v11.patch"; git add -N src/components/tabs/composables/useStripOverflow.ts
if has dist-v11; then build dist-v11; fi
for d in dist-base dist-v10 dist-v11; do [ -d "$d" ] || continue; printf '%s: ' "$d"; grep -rhoE 'min-h-0( min-w-0)? overflow-(y-clip|hidden|clip)' "$d/assets" | sort -u | tr '\n' ' '; echo; done
if [ -d dist-v10 ] && [ -d dist-v11 ]; then echo "== dist-v10 dist-v11"; node "$V10/same-dist.mjs" dist-v10 dist-v11; fi
