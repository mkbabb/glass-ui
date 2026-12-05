#!/usr/bin/env bash
# run.sh <engine> <port> <out> <labels> [scenes]: serves trees/critic-r2-dist on <port>, runs the
# probe, stops the server on exit. Run under the guard (WebKit under --exclusive webkit).
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
ENGINE="$1"; PORT="$2"; OUT="$3"; LABELS="$4"; SCENES="${5:-dock,sweep,film,chip}"
R="$LANE/readings/critic-r2"
node "$LANE/tools/serve.mjs" "$LANE/trees/critic-r2-dist" "$PORT" > "$R/serve-$OUT.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/base/" && break; sleep 0.2; done
echo "$(date +%T) $ENGINE $OUT $LABELS $SCENES"
node "$LANE/tools/critic-r2/probe.mjs" "$ENGINE" "$PORT" "$R/$OUT.json" "$LABELS" "$SCENES" > "$R/$OUT.log" 2>&1 || echo "probe exit $?"
echo "$(date +%T) done"
