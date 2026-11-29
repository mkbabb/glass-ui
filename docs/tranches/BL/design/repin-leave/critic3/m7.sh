#!/usr/bin/env bash
# m7.sh <engine> <filter>: round 2's leave-finished cells (harness/r2/probe.mjs) on
# trees/c3-m7, the 11.1.2 form (release head c61bad04b, phone-scroll's round 7, this patch
# with its detent edge kept), built with the builder's round-3 page. Run guarded.
set -uo pipefail
cd "$(dirname "$0")"
ENGINE="$1"; FILTER="$2"
PORT=$((5780 + RANDOM % 200))
./serve.sh ../trees/c3-m7 "$PORT" > "logs/serve-m7-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "server did not start" >&2; exit 3; }
node ../harness/r2/probe.mjs "$ENGINE" "$PORT" "logs/m7-$ENGINE-lf.jsonl" lf "$FILTER" > "logs/m7-$ENGINE-lf.out" 2>&1
echo "$(date +%T) m7 $ENGINE lf: $(wc -l < "logs/m7-$ENGINE-lf.jsonl") cells"
