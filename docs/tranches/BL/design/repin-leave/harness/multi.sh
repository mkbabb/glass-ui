#!/usr/bin/env bash
# multi.sh <tree> <port> <engine> <tag> <suite>... — serves the tree once (REKA_DIR picks the
# reka 2.11 build) and runs each probe suite against it, writing logs/<tag>-<engine>-<suite>.jsonl.
# Stops the server on exit. Run it under the guard (--exclusive webkit for webkit).
set -uo pipefail
cd "$(dirname "$0")"
TREE="$1"; PORT="$2"; ENGINE="$3"; TAG="$4"; shift 4
./serve.sh "$TREE" "$PORT" > "logs/serve-$PORT.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start (port taken?)" >&2; exit 3; }
STATUS=0
for SUITE in "$@"; do
  node probe.mjs "$ENGINE" "$PORT" "logs/$TAG-$ENGINE-$SUITE.jsonl" "$SUITE" > "logs/$TAG-$ENGINE-$SUITE.out" 2>&1 || STATUS=$?
  echo "$SUITE done ($(wc -l < "logs/$TAG-$ENGINE-$SUITE.jsonl") cells)"
done
exit $STATUS
