#!/usr/bin/env bash
# run.sh <engine> <suite>...: serves trees/c3-base and trees/c3-cure in turn (TREES= to
# narrow), runs each suite on each, writes logs/<tree>-<engine>-<suite>.jsonl, and stops
# each server on exit. Run under the guard (--exclusive webkit for webkit).
set -uo pipefail
cd "$(dirname "$0")"
ENGINE="$1"; shift
for TREE in ${TREES:-c3-base c3-cure}; do
  PORT=$((5480 + RANDOM % 300))
  ./serve.sh "../trees/$TREE" "$PORT" > "logs/serve-$TREE-$ENGINE.log" 2>&1 &
  SERVE=$!
  trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
  for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
  kill -0 $SERVE 2>/dev/null || { echo "server for $TREE did not start" >&2; exit 3; }
  for SUITE in "$@"; do
    node probe3.mjs "$ENGINE" "$PORT" "logs/$TREE-$ENGINE-$SUITE.jsonl" "$SUITE" > "logs/$TREE-$ENGINE-$SUITE.out" 2>&1
    echo "$(date +%T) $TREE $ENGINE $SUITE: $(wc -l < "logs/$TREE-$ENGINE-$SUITE.jsonl") cells"
  done
  kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true
done
