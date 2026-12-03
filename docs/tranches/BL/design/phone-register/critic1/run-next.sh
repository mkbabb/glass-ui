#!/usr/bin/env bash
# run-next.sh <port>: serves trees/critic1-dist, runs probe-next.mjs once, stops the server.
set -euo pipefail
HERE="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/critic1"
DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/trees/critic1-dist"
node "$HERE/serve.mjs" "$DIST" "$1" > "$HERE/readings/serve-next.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$1/critic1-base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui && node "$HERE/probe-next.mjs" "$1" "$HERE/readings/chromium-next-swipe.json" critic1-base,critic1-cure
