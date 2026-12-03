#!/usr/bin/env bash
# run.sh (the round-8 critic; critic7/run2.sh writing to critic8/logs) <tree> <dist> <engine> <tag> <spec>...: serves <tree>/<dist> once
# (vite preview, a child, stopped on exit), runs each spec, writes critic8/logs/<tag>-<engine>-
# <name>.jsonl. A spec is w7:wait (critic6/probe7w.mjs), k7:wait (harness/r7/probe7k.mjs),
# x7:<suites> (critic7/probe7x.mjs), s6:<suite> (harness/r6/probe6s.mjs), r5r:relay
# (critic5/probe5r.mjs), r2:<suite>[:<filter>] (harness/r2/probe.mjs).
# Run under the guard (--exclusive webkit for webkit).
set -uo pipefail
cd "$(dirname "$0")" || exit 1
# One heavy run per seat: wait for this seat's other run (a held seat whose owner is gone is
# taken over).
L="$(pwd)/.seat"
while ! mkdir "$L" 2>/dev/null; do
  owner=$(cat "$L/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$L"; continue; fi
  sleep 5
done
echo $$ > "$L/pid"
RL=..; H=$RL/harness; C5=$RL/critic5; C6=$RL/critic6
TREE="$(cd "$1" && pwd)" || exit 2; DIST="$2"; ENGINE="$3"; TAG="$4"; shift 4
[ -f "$TREE/$DIST/index.html" ] || { echo "no build: $TREE/$DIST" >&2; exit 2; }
export HANG_MS=${HANG_MS:-30000}
PORT=$((7600 + RANDOM % 300))
(cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port "$PORT" --strictPort) > "logs/serve-$TAG-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true; rm -rf "$L"' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
STATUS=0
for SPEC in "$@"; do
  KIND="${SPEC%%:*}"; REST="${SPEC#*:}"
  SUITE="${REST%%:*}"; FILTER=""; [ "$REST" != "$SUITE" ] && FILTER="${REST#*:}"
  NAME="$KIND-$(echo "$SUITE" | tr ',' '+')"; [ -n "$FILTER" ] && NAME="$NAME-$(echo "$FILTER" | tr ',' '+')"
  OUT="logs/$TAG-$ENGINE-$NAME"; rm -f "$OUT.jsonl"
  case "$KIND" in
    w7) node $C6/probe7w.mjs "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    k7) node $H/r7/probe7k.mjs "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    x7) node ../critic7/probe7x.mjs "$ENGINE" "$PORT" "$OUT.jsonl" "$SUITE" > "$OUT.out" 2>&1 || STATUS=$? ;;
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
