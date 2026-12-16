#!/usr/bin/env bash
# serve-run.sh <port> <label> -- <node script and its arguments>: serve dist-<label> of the
# scratch tree with `vite preview` on 127.0.0.1:<port>, wait for the page, run the script
# from tools/ (so its imports resolve through the tree's node_modules link), and stop the
# server on exit. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
T=$R/trees/t; L=$R/logs
port=$1; label=$2; shift 2; [ "$1" = "--" ] && shift
test -d "$T/dist-$label"
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config h.config.ts --outDir "dist-$label" --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.log" 2>&1 &
SERVE_PID=$!
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/h/h.html" && break; sleep 0.5; done
echo "$(date '+%F %T') serve dist-$label :$port; run $*" >> "$L/runs.log"
(cd "$R/tools" && NODE_PATH="$T/node_modules" node "$@")
echo "$(date '+%F %T') run done ($*)" >> "$L/runs.log"
