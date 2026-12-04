#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/critic3-dist on <port>, runs
# probe.mjs, stops the server on exit. Run under the guard (WebKit under --exclusive webkit):
#   guarded --timeout 30 -- bash critic3/run.sh chromium 7861 c-a freeze,refuse rel,mb08
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$C3/serve.mjs" "$TREES/critic3-dist" "$PORT" > "$C3/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "$C3/probe.mjs" "$ENGINE" "$PORT" "$C3/readings/$OUT.json" "$GRPS" "$LABELS"
echo "$(date +%T) done"
