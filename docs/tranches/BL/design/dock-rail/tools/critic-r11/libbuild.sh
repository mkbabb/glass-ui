#!/usr/bin/env bash
# libbuild.sh (the round-11 critic) <tree>: the package's own library build (vite build, the publish
# lifecycle with its declarations) in a tree, to read whether the dock and the rim share one
# ownAnimation module in dist/. Writes only inside the tree. Run under guarded.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/trees/$1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 2; }
cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn
echo "built $T/dist"
