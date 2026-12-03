#!/usr/bin/env bash
# run-sr.sh <engine> <port> <out-name> <groups> [labelspec]: serves trees/dist-sr on <port>
# and runs harness/probe.mjs once into readings/<out-name>.json; the server is stopped on exit.
#   guarded --timeout 30 -- tools/seat.sh tools/run-sr.sh chromium 4593 sr-chromium head,wheel,swipe
#   guarded --exclusive webkit --timeout 30 -- tools/seat.sh tools/run-sr.sh webkit 4594 sr-webkit head,wheel,script
set -euo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
C3="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/critic3"
DIST="$SR/trees/dist-sr"; REC="$SR/readings"
node "$C3/serve.mjs" "$DIST" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui && node "$SR/harness/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
