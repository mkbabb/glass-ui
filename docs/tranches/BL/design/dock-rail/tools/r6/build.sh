#!/usr/bin/env bash
# build.sh <tree-dir>: round 6's witness page (tools/r6/slim, the round-5 critic's with keyframes'
# dock shape) into <tree>/slim-dist-r6 (vite empties it). Library source is never touched. Run it under guarded.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$1" && pwd)"
rm -rf "$TREE/slim-r6"
mkdir -p "$TREE/slim-r6/mounts"
cp "$HERE/slim/index.html" "$HERE/slim/main.ts" "$HERE/slim/vite.slim.config.ts" "$TREE/slim-r6/"
cp "$HERE"/slim/mounts/*.vue "$TREE/slim-r6/mounts/"
cd "$TREE" && SLIM_OUT=slim-dist-r6 node node_modules/vite/bin/vite.js build --config slim-r6/vite.slim.config.ts --logLevel warn
echo "built: $TREE/slim-dist-r6"
