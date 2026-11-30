#!/usr/bin/env bash
# serve.sh <tree-dir> <port>: vite preview of the tree's witness-dist on 127.0.0.1:<port>.
# Run it in the background under the guard with an explicit timeout, and stop it by the
# guard's pid when the readings are taken.
set -euo pipefail
TREE="$(cd "$1" && pwd)"
PORT="$2"
[ -f "$TREE/witness-dist/witness/m1.html" ] || { echo "build first" >&2; exit 2; }
cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config witness/vite.witness.config.ts --port "$PORT"
