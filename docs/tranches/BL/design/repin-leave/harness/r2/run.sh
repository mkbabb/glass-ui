#!/usr/bin/env bash
# run.sh <tree> <port> <engine> <tag> <suite[:filter]>... : serves the tree once (REKA_DIR picks
# the reka 2.11 build), runs each suite, writes logs/<tag>-<engine>-<suite>.jsonl, and stops the
# server on exit. Run under the guard (--exclusive webkit for webkit).
set -uo pipefail
cd "$(dirname "$0")"
TREE="$1"; PORT="$2"; ENGINE="$3"; TAG="$4"; shift 4
./serve.sh "$TREE" "$PORT" > "logs/serve-$PORT.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start (port taken?)" >&2; exit 3; }
STATUS=0
for SPEC in "$@"; do
  SUITE="${SPEC%%:*}"; FILTER=""; [ "$SPEC" != "$SUITE" ] && FILTER="${SPEC#*:}"
  NAME="$SUITE"; [ -n "$FILTER" ] && NAME="$SUITE-$(echo "$FILTER" | tr ',' '+')"
  node probe.mjs "$ENGINE" "$PORT" "logs/$TAG-$ENGINE-$NAME.jsonl" "$SUITE" $FILTER > "logs/$TAG-$ENGINE-$NAME.out" 2>&1 || STATUS=$?
  echo "$(date +%T) $TAG $ENGINE $NAME: $(wc -l < "logs/$TAG-$ENGINE-$NAME.jsonl") cells"
done
exit $STATUS
