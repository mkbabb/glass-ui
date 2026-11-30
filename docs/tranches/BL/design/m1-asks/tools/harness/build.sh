#!/usr/bin/env bash
# build.sh <tree-dir>: copy the witness page into the tree and build it to witness-dist/.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
[ -d "$TREE/src" ] || { echo "no tree at $TREE" >&2; exit 2; }
mkdir -p "$TREE/witness"
cp "$HERE/m1.html" "$HERE/m1.ts" "$HERE/vite.witness.config.ts" "$TREE/witness/"
cd "$TREE" && exec node node_modules/vite/bin/vite.js build --config witness/vite.witness.config.ts
