#!/usr/bin/env bash
# seam.sh <engine> <port> <out> <labels>: serves trees/critic-r1-dist, runs seam.mjs, stops the server on exit.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204; R="$LANE/readings/critic-r1"
node "$LANE/tools/serve.mjs" "$LANE/trees/critic-r1-dist" "$2" > "$R/serve-$3.log" 2>&1 &
SERVER=$!; trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
node "$LANE/tools/critic-r1/seam.mjs" "$1" "$2" "$R/$3.json" "$4" > "$R/$3.log" 2>&1 || echo "seam exit $?"
