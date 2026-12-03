#!/usr/bin/env bash
# run.sh (repin-leave round 7; the round-6 critic's critic6/run7.sh) <tree> <engine> <tag> <spec>...:
# serves the tree's dist-demo once (a child, stopped on exit), runs each spec, writes
# harness/r7/logs/<tag>-<engine>-<name>.jsonl. A spec is w7:wait (critic6/probe7w.mjs, atlas's
# route wait, verbatim), k7:wait (probe7k.mjs, keyframes' surfacesLeft), s6:sub|ctxsub
# (harness/r6/probe6s.mjs), r5r:relay (critic5/probe5r.mjs, SCROLL_N), c5:<suite>
# (critic5/probe5c.mjs), r5:<suite> (harness/r5/probe5.mjs), c3:<suite> (harness/r4/probe-c3.mjs),
# r2:<suite>[:<filter>] (harness/r2/probe.mjs). ONLY= and SKIP= narrow the r5, c3 and c5 suites.
# Run under the guard (--exclusive webkit for webkit), through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
H=..; C5=../../critic5; C6=../../critic6
TREE="$1"; ENGINE="$2"; TAG="$3"; shift 3
export HANG_MS=${HANG_MS:-30000}
PORT=$((7300 + RANDOM % 300))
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
    w7) node $C6/probe7w.mjs "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    k7) node ./probe7k.mjs "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    s6) node $H/r6/probe6s.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    r5r) node $C5/probe5r.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    c5) node $C5/probe5c.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    r5) node $H/r5/probe5.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    c3) node $H/r4/probe-c3.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    *)  node $H/r2/probe.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" $FILTER > "$OUT.out" 2>&1 || STATUS=$? ;;
  esac
  echo "$(date +%T) $TAG $ENGINE $NAME: $(wc -l < "$OUT.jsonl" 2>/dev/null || echo 0) cells"
done
exit $STATUS
