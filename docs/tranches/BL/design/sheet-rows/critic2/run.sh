#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <groups> [labels]: serves trees/critic2-dist on <port> and
# runs probe.mjs once into critic2/readings/<out-name>.json; the server is stopped on exit.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
DIST="${DIST:-/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/critic2-dist}"
node "$C2/serve.mjs" "$DIST" "$2" > "$C2/readings/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
node "$C2/probe.mjs" "$1" "$2" "$C2/readings/$3.json" "$4" "${5:-}"
