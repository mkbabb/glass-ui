#!/usr/bin/env bash
# chromium-stack-run.sh <out.json>: serve the dock-frames stack tree's witness page and read
# it with witness.mjs in Chromium; the server stops on exit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
OUT="$1"
PORT=5195
pid=""
trap '[ -n "$pid" ] && kill "$pid" 2>/dev/null || true; wait 2>/dev/null || true' EXIT
"$HERE/harness/serve.sh" "$DIR/trees/r1-stack" "$PORT" > "$DIR/readings/serve-stack.log" 2>&1 &
pid=$!
for i in $(seq 1 60); do curl -sf -o /dev/null "http://127.0.0.1:$PORT/witness/m1.html" && break; sleep 0.5; done
node "$HERE/witness.mjs" chromium "$OUT" "stack=http://127.0.0.1:$PORT"
