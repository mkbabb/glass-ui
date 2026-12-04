#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/sr4-dist on <port>, runs the
# round-3 critic's probe (critic3/probe.mjs) into r4/readings/<out>.json, stops the server on
# exit. Under the guard (WebKit under --exclusive webkit):
#   guarded --timeout 30 -- bash r4/run.sh chromium 7871 c-freeze freeze,long rel,mb3,mb4
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$SR/critic3/serve.mjs" "$TREES/sr4-dist" "$PORT" > "$R4/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "${PROBE:-$SR/critic3/probe.mjs}" "$ENGINE" "$PORT" "$R4/readings/$OUT.json" "$GRPS" "$LABELS"
if [ "$ENGINE" = chromium ] && [ "${TWOTOUCH:-}" = 1 ]; then
  echo "$(date +%T) two fingers by CDP touch"
  node "$SR/critic3/diag-twotouch.mjs" "$PORT" "$LABELS"
fi
echo "$(date +%T) done"
