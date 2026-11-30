#!/usr/bin/env bash
# webkit-run.sh <engine> <out.json>: serve the base and cure trees' witness pages, read
# both with witness.mjs in one browser, and stop both servers on exit. Meant to run whole
# inside one guarded call, so the servers live only while the lock is held.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
ENGINE="$1"
OUT="$2"
BASE_PORT=5193
CURE_PORT=5194
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
"$HERE/harness/serve.sh" "$DIR/trees/r1-base" "$BASE_PORT" > "$DIR/readings/serve-base-$ENGINE.log" 2>&1 &
pids+=($!)
"$HERE/harness/serve.sh" "$DIR/trees/r1-work" "$CURE_PORT" > "$DIR/readings/serve-cure-$ENGINE.log" 2>&1 &
pids+=($!)
for i in $(seq 1 60); do
  if curl -sf -o /dev/null "http://127.0.0.1:$BASE_PORT/witness/m1.html" && curl -sf -o /dev/null "http://127.0.0.1:$CURE_PORT/witness/m1.html"; then break; fi
  sleep 0.5
done
node "$HERE/witness.mjs" "$ENGINE" "$OUT" "base=http://127.0.0.1:$BASE_PORT" "cure=http://127.0.0.1:$CURE_PORT"
