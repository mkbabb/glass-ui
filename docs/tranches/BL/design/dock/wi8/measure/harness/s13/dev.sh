#!/usr/bin/env bash
# dev.sh <dir> <port> -- <cmd...>: MEASURE-13 part S. Run INSIDE a guarded run. Serves <dir> by Vite's dev server on
# 127.0.0.1:<port> as a child of this run (stopped on exit), waits for it, then runs <cmd> from the harness directory.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; D="$1"; PORT="$2"; shift 3
(cd "$D" && exec node /Users/mkbabb/Programming/glass-ui/node_modules/vite/bin/vite.js --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 120); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
cd "$H" && "$@"
