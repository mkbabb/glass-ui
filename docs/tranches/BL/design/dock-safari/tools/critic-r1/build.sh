#!/usr/bin/env bash
# build.sh <tree-dir> <out-dir>
# Copies the critic's witness page into <tree>/demo/__critic/, builds it into
# <tree>/dist-critic/, and moves the build to <out-dir>. The library source is not touched.
# Run under the guard: ~/.claude/guard/guarded --timeout 15 -- build.sh <tree> <out>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
OUT="$2"
[ -f "$TREE/package.json" ] || { echo "not a tree: $TREE" >&2; exit 2; }
rm -rf "$TREE/demo/__critic" "$TREE/dist-critic"
mkdir -p "$TREE/demo/__critic"
cp -R "$HERE/harness/." "$TREE/demo/__critic/"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/__critic/vite.config.ts
rm -rf "$OUT"
mkdir -p "$(dirname "$OUT")"
mv "$TREE/dist-critic" "$OUT"
rm -rf "$TREE/demo/__critic"
echo "built: $OUT"
