#!/usr/bin/env bash
# run.sh <engine> <suite>...: serves trees/c4-base and trees/c4-cure in turn (TREES= to
# narrow), runs each suite on each with PROBE (default probe4.mjs; P3=1 runs the round-3
# critic's probe3.mjs on this page), writes logs/<tree>-<engine>-<suite>.jsonl, and stops
# each server on exit. Run under the guard (--exclusive webkit for webkit), through seat.sh.
set -uo pipefail
cd "$(dirname "$0")"
ENGINE="$1"; shift
PROBE=probe4.mjs; TAG=""
if [ -n "${P3:-}" ]; then PROBE=../critic3/probe3.mjs; TAG="p3-"; fi
for TREE in ${TREES:-c4-base c4-cure}; do
  PORT=$((5780 + RANDOM % 200))
  ./serve.sh "../trees/$TREE" "$PORT" > "logs/serve-$TREE-$ENGINE.log" 2>&1 &
  SERVE=$!
  trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
  for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
  kill -0 $SERVE 2>/dev/null || { echo "server for $TREE did not start" >&2; exit 3; }
  for SUITE in "$@"; do
    L="logs/$TREE-$ENGINE-$TAG$SUITE"
    node "$PROBE" "$ENGINE" "$PORT" "$L.jsonl" "$SUITE" > "$L.out" 2>&1
    echo "$(date +%T) $TREE $ENGINE $TAG$SUITE: $(wc -l < "$L.jsonl") cells"
  done
  kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true
done
