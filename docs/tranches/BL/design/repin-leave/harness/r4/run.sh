#!/usr/bin/env bash
# run.sh <tree> <engine> <tag> <spec>...: serves the tree's dist-demo once (REKA_DIR picks the
# reka 2.11 build), runs each spec, writes logs/<tag>-<engine>-<name>.jsonl, and stops the
# server on exit. A spec is c3:<suite> (probe-c3.mjs, the critic's page; ONLY= and SKIP=
# narrow it) or r2:<suite>[:<filter>] (round 2's probe.mjs and page). Run under the guard
# (--exclusive webkit for webkit), through seat.sh.
set -uo pipefail
cd "$(dirname "$0")"
TREE="$1"; ENGINE="$2"; TAG="$3"; shift 3
export HANG_MS=${HANG_MS:-30000}
PORT=$((5900 + RANDOM % 300))
./serve.sh "$TREE" "$PORT" > "logs/serve-$TAG-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
STATUS=0
for SPEC in "$@"; do
  KIND="${SPEC%%:*}"; REST="${SPEC#*:}"
  SUITE="${REST%%:*}"; FILTER=""; [ "$REST" != "$SUITE" ] && FILTER="${REST#*:}"
  NAME="$SUITE"; [ -n "$FILTER" ] && NAME="$SUITE-$(echo "$FILTER" | tr ',' '+')"
  OUT="logs/$TAG-$ENGINE-$NAME"
  if [ "$KIND" = c3 ]; then node probe-c3.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$?
  else node ../r2/probe.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" $FILTER > "$OUT.out" 2>&1 || STATUS=$?; fi
  echo "$(date +%T) $TAG $ENGINE $NAME: $(wc -l < "$OUT.jsonl") cells"
done
exit $STATUS
