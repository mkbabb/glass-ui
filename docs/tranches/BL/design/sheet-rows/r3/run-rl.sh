#!/usr/bin/env bash
# r3/run-rl.sh (round 3, from r2/run-rl.sh) <label> <engine> <specs>: the detented sheet's leave cells on trees/sr3-rl/<label>,
# served once by vite preview from trees/sr3 (a child, stopped on exit). Specs, comma
# separated: lf (harness/r2/probe.mjs lf, the dsheet cells), wait (critic6/probe7w.mjs),
# kwait (harness/r7/probe7k.mjs), x (critic7/probe7x.mjs reopen,early with SURF=dsheet).
# Writes r3/readings/rl/<label>-<engine>-<spec>.jsonl.
#   guarded --timeout 40 -- bash r3/seat.sh bash r3/run-rl.sh base chromium lf,wait,kwait,x
#   guarded --exclusive webkit --timeout 40 -- bash r3/seat.sh bash r3/run-rl.sh base webkit ...
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
RL="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/repin-leave"
TREE="$SR/trees/sr3"; DIST="$SR/trees/sr3-rl/$1"; ENGINE="$2"; REC="$SR/r3/readings/rl"
mkdir -p "$REC"
[ -f "$DIST/index.html" ] || { echo "no build: $DIST" >&2; exit 2; }
export HANG_MS=${HANG_MS:-30000}
PORT=$((7900 + RANDOM % 90))
(cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "$DIST" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$1-$ENGINE.log" 2>&1 &
SERVE=$!
trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
STATUS=0
cd "$RL/critic8"
for SPEC in ${3//,/ }; do
  OUT="$REC/$1-$ENGINE-$SPEC"; rm -f "$OUT.jsonl"
  case "$SPEC" in
    lf) node "$RL/harness/r2/probe.mjs" "$ENGINE" "$PORT" "$OUT.jsonl" lf dsheet > "$OUT.out" 2>&1 || STATUS=$? ;;
    wait) node "$RL/critic6/probe7w.mjs" "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    kwait) node "$RL/harness/r7/probe7k.mjs" "$ENGINE" "$PORT" "$OUT.jsonl" > "$OUT.out" 2>&1 || STATUS=$? ;;
    x) SURF=dsheet node "$RL/critic7/probe7x.mjs" "$ENGINE" "$PORT" "$OUT.jsonl" reopen,early > "$OUT.out" 2>&1 || STATUS=$? ;;
    *) echo "unknown spec $SPEC" >&2; STATUS=4 ;;
  esac
  echo "$(date +%T) $1 $ENGINE $SPEC: $(wc -l < "$OUT.jsonl" 2>/dev/null || echo 0) lines"
done
exit $STATUS
