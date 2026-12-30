#!/usr/bin/env bash
# serve16.sh <tree> <dist> <port> -- <cmd...>: run inside a guarded run. Serves <tree>/<dist> on <port> as a child of the run,
# stopped on exit, waits for it, then runs <cmd>.
set -u
T="$1"; D="$2"; PORT="$3"; shift 4
(cd "$T" && exec env -u NODE_OPTIONS node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$D" --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
"$@"
