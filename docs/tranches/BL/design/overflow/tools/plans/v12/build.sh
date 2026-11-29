#!/usr/bin/env bash
# build.sh <tree>: in <tree> (trees/v11: the tag v11.1.1 without docs/, its own git root, with
# dist-base, dist-v10 and dist-v11 built by ../v11/build-all.sh and the six witness pages in
# place), checks that the tree's git diff of src and tests is cure.patch (v12), builds dist-v12
# with the same config and pages, prints the region's row binding in dist-v11 and dist-v12, and
# compares the two file by file, content hashes taken out (../v10/same-dist.mjs). Run under the
# guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OVF="$(cd "$HERE/../../.." && pwd)"
TREE="$(cd "$1" && pwd)"
cd "$TREE"
diff <(git diff src tests | grep -v '^index ') <(grep -v '^index ' "$OVF/cure.patch") > /dev/null || { echo "the tree is not at cure.patch" >&2; exit 2; }
node node_modules/vite/bin/vite.js build --config vite.v11.config.ts --outDir dist-v12 --emptyOutDir > build-dist-v12.log 2>&1
echo "built dist-v12"
for d in dist-v11 dist-v12; do printf '%s: ' "$d"; grep -rhoE "gridTemplateRows:[^}]{0,60}" "$d/assets" | sort -u | tr '\n' ' '; echo; done
echo "== dist-v11 dist-v12"
node "$OVF/tools/plans/v10/same-dist.mjs" dist-v11 dist-v12
