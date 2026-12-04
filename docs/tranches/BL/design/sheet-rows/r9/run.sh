#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/sr9-dist on <port>, runs
# r9/probe.mjs (the round-7 critic's critic7/probe.mjs, copied whole), stops the server on exit.
# Under the guard (WebKit under --exclusive webkit).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$R9/serve.mjs" "$TREES/sr9-dist" "$PORT" > "$R9/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "$R9/probe.mjs" "$ENGINE" "$PORT" "$R9/readings/$OUT.json" "$GRPS" "$LABELS" > "$R9/readings/$OUT.log" 2>&1 || echo "probe exit $?"
echo "$(date +%T) done"
