#!/usr/bin/env bash
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
ENGINE="$1"; PORT="$2"
node "$C5/serve.mjs" "$TREES/critic5-dist" "$PORT" > "$C5/readings/serve-order-$ENGINE.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
for L in mbo rel; do echo "== $L"; node "$C5/${ORDER:-order.mjs}" "$ENGINE" "$PORT" "$L" "$C5/readings/order-$ENGINE-$L.json"; done
