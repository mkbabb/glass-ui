#!/usr/bin/env bash
# run-pr.sh <engine> <port> <out-name> <labels> [groups]: serves trees/dist-pr on <port> and
# runs the phone-register round 3 critic's probe (phone-register/critic3/probe.mjs) once into
# readings/<out-name>.json; the server is stopped on exit. SCROLLS passes through.
#   guarded --timeout 30 -- tools/run-pr.sh chromium 4591 pr4-chromium pr-base,pr-r3,pr-r4 sheet,scroll
#   guarded --exclusive webkit --timeout 30 -- tools/run-pr.sh webkit 4592 pr4-webkit ...
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
C3="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/critic3"
DIST="$SR/trees/dist-pr"; REC="$SR/readings"
node "$C3/serve.mjs" "$DIST" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/pr-base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui && node "$C3/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
