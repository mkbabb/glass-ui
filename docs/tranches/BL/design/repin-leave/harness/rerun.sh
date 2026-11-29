#!/usr/bin/env bash
# rerun.sh <tree> <port> <engine> <tag> <suite> <filter> [out] — runs the cells whose id
# holds <filter> into [out] (default logs/<tag>-<engine>-<suite>.rerun.jsonl, which merge.py
# folds into the suite's log in place of the cells that errored). Stops the server on exit;
# run it under the guard.
set -uo pipefail
cd "$(dirname "$0")"
TREE="$1"; PORT="$2"; ENGINE="$3"; TAG="$4"; SUITE="$5"; FILTER="$6"
OUT="${7:-logs/$TAG-$ENGINE-$SUITE.rerun.jsonl}"
./serve.sh "$TREE" "$PORT" > "logs/serve-$PORT.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start (port taken?)" >&2; exit 3; }
node probe.mjs "$ENGINE" "$PORT" "$OUT" "$SUITE" "$FILTER" > "${OUT%.jsonl}.out" 2>&1
STATUS=$?
echo "$SUITE $FILTER done ($(wc -l < "$OUT") cells in $OUT)"
exit $STATUS
