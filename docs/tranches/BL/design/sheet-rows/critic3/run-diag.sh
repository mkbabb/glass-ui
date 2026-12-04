#!/usr/bin/env bash
# run-diag.sh <port> <script> <args...>: serves trees/critic3-dist and runs a diagnostic script.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
PORT="$1"; shift
node "$C3/serve.mjs" "$TREES/critic3-dist" "$PORT" > /dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/rel/" && break; sleep 0.2; done
node "$@"
