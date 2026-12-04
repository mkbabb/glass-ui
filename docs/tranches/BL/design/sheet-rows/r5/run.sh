#!/usr/bin/env bash
# run.sh <engine> <port> <out> <groups> <labels>: serves trees/sr5-dist on <port>, runs
# r5/probe.mjs into r5/readings/<out>.json, stops the server on exit. Under the guard (WebKit
# under --exclusive webkit):
#   guarded --timeout 30 -- bash r5/run.sh chromium 7881 c-uoh uoh,uoh2 rel,mbo,mb6o
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
ENGINE="$1"; PORT="$2"; OUT="$3"; GRPS="$4"; LABELS="$5"
node "$SR/critic4/serve.mjs" "$TREES/sr5-dist" "$PORT" > "$R5/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $GRPS $LABELS"
node "$R5/probe.mjs" "$ENGINE" "$PORT" "$R5/readings/$OUT.json" "$GRPS" "$LABELS" > "$R5/readings/$OUT.log" 2>&1
python3 -I "$SR/critic4/sum.py" "$R5/readings/$OUT.json" > "$R5/readings/$OUT-summary.txt"
echo "$(date +%T) done: $(grep -c . "$R5/readings/$OUT-summary.txt") summary lines"
