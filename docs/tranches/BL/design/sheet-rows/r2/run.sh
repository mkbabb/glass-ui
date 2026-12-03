#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <groups> [labels]: serves trees/dist-r2 on <port> and runs
# r2/probe.mjs once into r2/readings/<out-name>.json; the server is stopped on exit.
set -euo pipefail
R2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r2"
DIST="${DIST:-/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/dist-r2}"
node "$R2/serve.mjs" "$DIST" "$2" > "$R2/readings/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
node "$R2/probe.mjs" "$1" "$2" "$R2/readings/$3.json" "$4" "${5:-}"
