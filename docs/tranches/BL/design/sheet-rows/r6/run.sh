#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/sr6-dist on <port>, runs
# r6/probe.mjs, stops the server on exit. Under the guard (WebKit under --exclusive webkit).
#   guarded --timeout 20 -- bash r6/run.sh chromium 5761 c-a lostall,linkdrag rel,mbo,mb7o
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$R6/serve.mjs" "$TREES/sr6-dist" "$PORT" > "$R6/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "$R6/probe.mjs" "$ENGINE" "$PORT" "$R6/readings/$OUT.json" "$GRPS" "$LABELS" > "$R6/readings/$OUT.log" 2>&1 || echo "probe exit $?"
echo "$(date +%T) done"
