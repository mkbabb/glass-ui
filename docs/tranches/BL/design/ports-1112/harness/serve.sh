#!/usr/bin/env bash
# serve.sh <label> <port>: vite preview of trees/head/dist-<label> on 127.0.0.1:<port>.
# Started by run.sh as a child, so the guard that runs the batch owns it.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "${TREE:-$HERE/../trees/head}"; pwd)"
[ -f "$TREE/dist-$1/index.html" ] || { echo "build first: dist-$1" >&2; exit 2; }
cd "$TREE"
exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$1" --host 127.0.0.1 --port "$2" --strictPort
