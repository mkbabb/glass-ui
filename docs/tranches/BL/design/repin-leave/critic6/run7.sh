#!/usr/bin/env bash
# run7.sh <tree> <engine> <tag> <spec>...: the builder's harness/r6/run.sh, writing to
# critic6/logs. Serves the tree's dist-demo once (a child, stopped on exit), runs each spec:
# s6:sub (harness/r6/probe6s.mjs), r5r:relay (critic5/probe5r.mjs, SCROLL_N), c5:<suite>
# (critic5/probe5c.mjs), r5:<suite> (harness/r5/probe5.mjs), c3:<suite> (harness/r4/probe-c3.mjs),
# r2:<suite>[:<filter>] (harness/r2/probe.mjs), w7:wait (probe7w.mjs). Run under the guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
H=../harness; C5=../critic5
TREE="$1"; ENGINE="$2"; TAG="$3"; shift 3
export HANG_MS=${HANG_MS:-30000}
PORT=$((6900 + RANDOM % 300))
$H/r6/serve.sh "$TREE" "$PORT" > "logs/serve-$TAG-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
STATUS=0
for SPEC in "$@"; do
  KIND="${SPEC%%:*}"; REST="${SPEC#*:}"
  SUITE="${REST%%:*}"; FILTER=""; [ "$REST" != "$SUITE" ] && FILTER="${REST#*:}"
  NAME="$KIND-$SUITE"; [ -n "$FILTER" ] && NAME="$NAME-$(echo "$FILTER" | tr ',' '+')"
  OUT="logs/$TAG-$ENGINE-$NAME"; rm -f "$OUT.jsonl"
  case "$KIND" in
    r5r) node $C5/probe5r.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    s6) node $H/r6/probe6s.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    w7) node ./probe7w.mjs "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    c5) node $C5/probe5c.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    r5) node $H/r5/probe5.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    c3) node $H/r4/probe-c3.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    *)  node $H/r2/probe.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" $FILTER > "$OUT.out" 2>&1 || STATUS=$? ;;
  esac
  echo "$(date +%T) $TAG $ENGINE $NAME: $(wc -l < "$OUT.jsonl" 2>/dev/null || echo 0) cells"
done
exit $STATUS
