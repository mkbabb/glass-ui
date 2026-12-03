#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <labels> [groups]: serves trees/dist3 on <port>, runs
# probe.mjs once into readings/r3/<out-name>.json, stops the server on exit.
#   guarded --timeout 30 -- tools/r3/run.sh chromium 4471 chromium base,r2,cure
#   guarded --exclusive webkit --timeout 30 -- tools/r3/run.sh webkit 4472 webkit base,r2,cure
#   guarded --timeout 20 -- tools/r3/run.sh firefox 4473 firefox base,r2,cure sheet,nohas
set -euo pipefail
PR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register"
HERE="$PR/tools/r3"
REC="$PR/readings/r3"; mkdir -p "$REC"
node "$HERE/serve.mjs" "$PR/trees/dist3" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui && node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
