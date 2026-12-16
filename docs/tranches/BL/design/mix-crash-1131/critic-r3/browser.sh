#!/usr/bin/env bash
# browser.sh <engine>... : serve trees/c3/dist-c3 on 127.0.0.1:5861 and run cells.mjs in each
# engine, one browser at a time. The server stops on exit. Run INSIDE one guarded run (WebKit
# engines under --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
C=$D/critic-r3
T=$D/trees/c3
L=$C/logs
PORT=5861
[ -d "$T/dist-c3" ] || { echo "no build at $T/dist-c3"; exit 1; }
cd "$T"
CRIT_OUT=dist-c3 node node_modules/vite/bin/vite.js preview --config crit.config.ts \
  --host 127.0.0.1 --port "$PORT" --strictPort > "$L/serve.log" 2>&1 &
SERVE_PID=$!
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
up=0
for _ in $(seq 1 60); do
  curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/tests-visual/crit/crit-harness.html" && { up=1; break; }
  sleep 0.5
done
[ "$up" = 1 ] || { echo "server did not come up"; exit 1; }
for engine in "$@"; do
  echo "$(date '+%F %T') cells $engine start" >> "$L/runs.log"
  node "$C/cells.mjs" "$engine" "$PORT" "$L/cells.$engine.json" > "$L/cells.$engine.txt" 2>&1 \
    || echo "cells rc=$?" >> "$L/cells.$engine.txt"
  echo "$(date '+%F %T') cells $engine done: $(grep -c '^CRASH' "$L/cells.$engine.txt" || true) crash, $(grep -c '^alive' "$L/cells.$engine.txt" || true) alive, $(grep -c '^ERROR' "$L/cells.$engine.txt" || true) error" >> "$L/runs.log"
done
