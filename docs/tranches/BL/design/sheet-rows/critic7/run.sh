#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/critic7-dist on <port>, runs
# critic7/probe.mjs, stops the server on exit. Under the guard (WebKit under --exclusive webkit).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$C7/serve.mjs" "$TREES/critic7-dist" "$PORT" > "$C7/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "$C7/probe.mjs" "$ENGINE" "$PORT" "$C7/readings/$OUT.json" "$GRPS" "$LABELS" > "$C7/readings/$OUT.log" 2>&1 || echo "probe exit $?"
echo "$(date +%T) done"
