#!/usr/bin/env bash
# serve.sh <tree-dir> <port>: vite preview of the tree's dist-demo on 127.0.0.1:<port>.
# Started by the batch scripts as a child, so the guard that runs the batch owns it.
set -euo pipefail
TREE="$(cd "$1"; pwd)"
PORT="$2"
CONFIG=demo/vite.demo-dist.config.ts
OUT=dist-demo
if [ -n "${REKA_DIR:-}" ]; then CONFIG=demo/vite.reka211.config.ts; OUT=dist-demo-211; fi
[ -f "$TREE/$OUT/index.html" ] || { echo "build first" >&2; exit 2; }
cd "$TREE"
exec node node_modules/vite/bin/vite.js preview --config "$CONFIG" --host 127.0.0.1 --port "$PORT" --strictPort
