#!/usr/bin/env bash
# batch.sh <tree> <port> <engine> <suite> <out.jsonl> [filter]
# Serves the tree's dist-demo as a child of this script, runs one probe suite in one
# engine, and stops the server on exit. Run the whole batch under the guard:
#   guarded --timeout 40 -- ./batch.sh ../trees/base 5571 chromium tap logs/base-chromium-tap.jsonl
#   guarded --exclusive webkit --timeout 40 -- ./batch.sh ... webkit ...
set -euo pipefail
cd "$(dirname "$0")"
TREE="$1"; PORT="$2"; ENGINE="$3"; SUITE="$4"; OUT="$5"; FILTER="${6:-}"
./serve.sh "$TREE" "$PORT" > "logs/serve-$PORT.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
sleep 1
kill -0 $SERVE 2>/dev/null || { echo "the server did not start (port taken?)" >&2; exit 3; }
set +e
node probe.mjs "$ENGINE" "$PORT" "$OUT" "$SUITE" $FILTER
STATUS=$?
exit $STATUS
