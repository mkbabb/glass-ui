#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <labels> [groups]: serves trees/critic3-dist on <port>,
# runs probe.mjs once into critic3/readings/<out-name>.json, stops the server on exit.
#   guarded --timeout 30 -- ./run.sh chromium 4491 chromium critic3-base,critic3-cure
#   guarded --exclusive webkit --timeout 30 -- ./run.sh webkit 4492 webkit critic3-base,critic3-cure
set -euo pipefail
HERE="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/critic3"
DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/trees/critic3-dist"
REC="$HERE/readings"
node "$HERE/serve.mjs" "$DIST" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/critic3-base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui && node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
