#!/usr/bin/env bash
# serve.sh <port> <label> -- <node script and args>: serve trees/c1/dist-<label> with vite
# preview on 127.0.0.1:<port>, run the script from critic-r1/, stop the server on exit.
# Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c1; L=$R/critic-r1/logs
port=$1; label=$2; shift 2; [ "$1" = "--" ] && shift
test -d "$C/dist-$label"
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
(cd "$C" && exec node node_modules/vite/bin/vite.js preview --config h.config.ts --outDir "dist-$label" --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.log" 2>&1 &
SERVE_PID=$!
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/h/h.html" && break; sleep 0.5; done
echo "$(date '+%F %T') serve dist-$label :$port; run $*" >> "$L/runs.log"
(cd "$R/critic-r1" && NODE_PATH="$C/node_modules" node "$@")
echo "$(date '+%F %T') done ($*)" >> "$L/runs.log"
