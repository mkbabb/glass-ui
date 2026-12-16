#!/usr/bin/env bash
# r3-browser.sh <engine>... : serve trees/t/dist-r3 on 127.0.0.1:5851 and run r3-cells.mjs
# in each engine, one browser at a time. The server stops on exit. Run INSIDE one guarded
# run (WebKit engines under --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
L=$D/logs
PORT=5851
[ -d "$T/dist-r3" ] || { echo "no build at $T/dist-r3"; exit 1; }
(cd "$T" && CRIT_OUT=dist-r3 exec node node_modules/vite/bin/vite.js preview --config crit.config.ts \
  --host 127.0.0.1 --port "$PORT" --strictPort) > "$L/r3-serve.log" 2>&1 &
SERVE_PID=$!
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
up=0
for _ in $(seq 1 60); do
  curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/tests-visual/crit/crit-harness.html" && { up=1; break; }
  sleep 0.5
done
[ "$up" = 1 ] || { echo "server did not come up"; exit 1; }
for engine in "$@"; do
  echo "$(date '+%F %T') r3 cells $engine start" >> "$L/runs.log"
  node "$D/tools/r3-cells.mjs" "$engine" "$PORT" "$L/r3-cells.$engine.json" > "$L/r3-cells.$engine.txt" 2>&1 \
    || echo "r3-cells rc=$?" >> "$L/r3-cells.$engine.txt"
  echo "$(date '+%F %T') r3 cells $engine done: $(grep -c '^CRASH' "$L/r3-cells.$engine.txt" || true) crash, $(grep -c '^alive' "$L/r3-cells.$engine.txt" || true) alive, $(grep -c '^ERROR' "$L/r3-cells.$engine.txt" || true) error" >> "$L/runs.log"
done
