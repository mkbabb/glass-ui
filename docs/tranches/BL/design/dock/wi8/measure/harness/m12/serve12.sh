#!/usr/bin/env bash
# serve12.sh <tree-dir> <dist-dir name> <port> -- <cmd...>: MEASURE-12 part H. Run INSIDE a guarded run. m11/serve11.sh
# for any tree: serves <tree>/<dist> by vite preview on <port> as a child of this run (stopped on exit), waits for it,
# then runs <cmd> from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; DIST="$2"; PORT="$3"; shift 4
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
cd "$H" && "$@"
