#!/usr/bin/env bash
# daraksha-budget.sh <daraksha-tree> <glass-package-dir> <label> <record-dir>
# Seats a copy of the glass package (package.json, dist) in the tree's node_modules, builds
# daraksha (vite-ssg build, with attrib.config.ts reading each chunk's modules), runs its own
# check-budget.mjs and the byte reader, and writes
# the readings to <record-dir>/<label>.*. Run under the guard.
set -uo pipefail
TREE="$(cd "$1"; pwd)"; PKG="$(cd "$2"; pwd)"; LABEL="$3"; REC="$(cd "$4"; pwd)"
HERE="$(cd "$(dirname "$0")" && pwd)"
G="$TREE/node_modules/@mkbabb/glass-ui"
rm -rf "$G"; mkdir -p "$G"
cp "$PKG/package.json" "$G/"; cp -R "$PKG/dist" "$G/dist"
echo "glass $(grep -m1 '"version"' "$G/package.json") from $PKG" > "$REC/$LABEL.build.log"
cd "$TREE"
rm -rf dist
cp "$HERE/attrib.config.ts" "$TREE/attrib.config.ts"
ATTRIB_OUT="$REC/$LABEL.attrib.json" node node_modules/vite-ssg/bin/vite-ssg.js build --config attrib.config.ts >> "$REC/$LABEL.build.log" 2>&1 || { echo "build failed" >> "$REC/$LABEL.build.log"; exit 1; }
node scripts/check-budget.mjs > "$REC/$LABEL.check-budget.txt" 2>&1; echo "check-budget exit $?" >> "$REC/$LABEL.check-budget.txt"
node "$HERE/daraksha-bytes.mjs" dist > "$REC/$LABEL.bytes.json"
echo "done $LABEL"
