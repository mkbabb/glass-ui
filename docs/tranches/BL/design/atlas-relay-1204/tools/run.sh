#!/usr/bin/env bash
# run.sh <engine> <port> <out> <labels> [scenes]: serves trees/dist on <port>, runs tools/probe.mjs,
# stops the server on exit. Under the guard (WebKit under --exclusive webkit).
#   guarded --timeout 30 -- bash tools/run.sh chromium 7461 c1 base,g1,mb08,rc5,rc5g1
#   guarded --exclusive webkit --timeout 30 -- bash tools/run.sh webkit 7462 w1 base,g1,mb08,rc5,rc5g1
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
ENGINE="$1"; PORT="$2"; OUT="$3"; LABELS="$4"; SCENES="${5:-dock,sheet}"
node "$LANE/tools/serve.mjs" "$LANE/trees/dist" "$PORT" > "$LANE/readings/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/base/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $LABELS $SCENES"
node "$LANE/tools/probe.mjs" "$ENGINE" "$PORT" "$LANE/readings/$OUT.json" "$LABELS" "$SCENES" > "$LANE/readings/$OUT.log" 2>&1 || echo "probe exit $?"
echo "$(date +%T) done"
