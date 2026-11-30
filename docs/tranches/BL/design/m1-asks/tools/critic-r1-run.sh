#!/usr/bin/env bash
# critic-r1-run.sh <script.mjs> <engine> <out.json>: serve the critic's base and cure trees'
# witness pages, read both with the given script in one browser, and stop both servers on
# exit. Run it whole inside one guarded call.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
SCRIPT="$1"
ENGINE="$2"
OUT="$3"
BASE_PORT="${BASE_PORT:-5293}"
CURE_PORT="${CURE_PORT:-5294}"
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
"$HERE/harness/serve.sh" "$DIR/trees/critic-r1" "$BASE_PORT" > /dev/null 2>&1 &
pids+=($!)
"$HERE/harness/serve.sh" "$DIR/trees/critic-r1-cure" "$CURE_PORT" > /dev/null 2>&1 &
pids+=($!)
for i in $(seq 1 60); do
  if curl -sf -o /dev/null "http://127.0.0.1:$BASE_PORT/witness/m1.html" && curl -sf -o /dev/null "http://127.0.0.1:$CURE_PORT/witness/m1.html"; then break; fi
  sleep 0.5
done
node "$SCRIPT" "$ENGINE" "$OUT" "base=http://127.0.0.1:$BASE_PORT" "cure=http://127.0.0.1:$CURE_PORT"
