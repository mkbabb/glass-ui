#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <groups> [labels]: serves trees/sr3-dist on <port> and
# runs probe.mjs once into r3/readings/<out-name>.json; the server is stopped on exit.
#   guarded --timeout 30 -- bash r3/run.sh chromium 7811 c-write write rel,r2mb,mb3
#   guarded --exclusive webkit --timeout 30 -- bash r3/run.sh webkit 7812 w-write write rel,r2mb,mb3
set -euo pipefail
R3="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3"
DIST="${DIST:-/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/sr3-dist}"
node "$R3/serve.mjs" "$DIST" "$2" > "$R3/readings/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/rel/" && break; sleep 0.2; done
echo "$(date +%T) start $1 $3 $4 ${5:-}"
node "$R3/probe.mjs" "$1" "$2" "$R3/readings/$3.json" "$4" "${5:-}"
echo "$(date +%T) end $1 $3"
