#!/usr/bin/env bash
# build-tree.sh <tree-dir>
# Copies the witness page (tools/harness) into <tree>/demo/__safari/ and builds it into
# <tree>/dist-safari/. The library source is never touched. Run under the guard:
#   ~/.claude/guard/guarded --timeout 15 -- tools/build-tree.sh trees/base
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
[ -e "$TREE/node_modules" ] || { echo "no node_modules in $TREE" >&2; exit 2; }
rm -rf "$TREE/demo/__safari"
mkdir -p "$TREE/demo/__safari"
cp -R "$HERE/harness/." "$TREE/demo/__safari/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/__safari/vite.config.ts
echo "built: $TREE/dist-safari"
