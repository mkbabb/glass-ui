#!/usr/bin/env bash
# run.sh <tree> <engine> <tag> <spec>...: serves the tree's dist-demo once, runs each spec,
# writes logs/<tag>-<engine>-<name>.jsonl, and stops the server on exit. A spec is
# r5:<suite> (probe5.mjs: relay, ariahid, glide, ctx, dlgsel, vbox), c3:<suite> (round 4's
# probe-c3.mjs, the round-3 critic's suites) or r2:<suite>[:<filter>] (round 2's probe.mjs
# and page). ONLY= and SKIP= narrow the r5 and c3 suites. Run under the guard
# (--exclusive webkit for webkit), through seat.sh.
set -uo pipefail
cd "$(dirname "$0")"
TREE="$1"; ENGINE="$2"; TAG="$3"; shift 3
export HANG_MS=${HANG_MS:-30000}
PORT=$((6200 + RANDOM % 300))
./serve.sh "$TREE" "$PORT" > "logs/serve-$TAG-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
STATUS=0
for SPEC in "$@"; do
  KIND="${SPEC%%:*}"; REST="${SPEC#*:}"
  SUITE="${REST%%:*}"; FILTER=""; [ "$REST" != "$SUITE" ] && FILTER="${REST#*:}"
  NAME="$KIND-$SUITE"; [ -n "$FILTER" ] && NAME="$NAME-$(echo "$FILTER" | tr ',' '+')"
  OUT="logs/$TAG-$ENGINE-$NAME"
  case "$KIND" in
    r5) node probe5.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    c3) node ../r4/probe-c3.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
    *)  node ../r2/probe.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" $FILTER > "$OUT.out" 2>&1 || STATUS=$? ;;
  esac
  echo "$(date +%T) $TAG $ENGINE $NAME: $(wc -l < "$OUT.jsonl") cells"
done
exit $STATUS
