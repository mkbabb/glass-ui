#!/usr/bin/env bash
# critic-r3-build.sh <tree-dir>: copy the round-3 critic's witness page into the tree and
# build it to witness-dist/ (the vite cache inside the tree, never the linked node_modules).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/src" ] || { echo "no tree at $TREE" >&2; exit 2; }
mkdir -p "$TREE/witness"
cp "$HERE/critic-r3-harness/m1.html" "$HERE/critic-r3-harness/m1.ts" "$HERE/critic-r3-harness/vite.witness.config.ts" "$TREE/witness/"
cd "$TREE" && exec node node_modules/vite/bin/vite.js build --config witness/vite.witness.config.ts
