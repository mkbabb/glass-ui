#!/usr/bin/env bash
# cells.sh <engine>: serve round 2's critic builds (dist-cbase: v11.3.0 + the mix-crash row;
# dist-ccure: + cure.patch, byte-equal to today's) in turn and run press.mjs on each; each
# server is stopped on exit. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r3; L=$C/logs; engine="$1"
test -d "$T/.git"
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
port=4791
for label in cbase ccure; do
  (cd "$T" && exec node node_modules/vite/bin/vite.js preview --config crit.config.ts --outDir "dist-$label" --host 127.0.0.1 --port $port --strictPort) > "$L/serve.$label.$engine.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/crit/c2-harness.html" && break; sleep 0.5; done
  echo "$(date '+%F %T') press $engine $label start" >> "$L/runs.log"
  (cd "$C" && node press.mjs "$engine" "$label" "$port" "$L/press.$label.$engine.json") > "$L/press.$label.$engine.txt" 2>&1 || echo "probe rc=$?" >> "$L/press.$label.$engine.txt"
  echo "$(date '+%F %T') press $engine $label done: $(grep -c '^alive' "$L/press.$label.$engine.txt" || true) alive, $(grep -c '^CRASH' "$L/press.$label.$engine.txt" || true) crash, $(grep -c '^ERROR' "$L/press.$label.$engine.txt" || true) error" >> "$L/runs.log"
  kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; SERVE_PID=
  port=$((port+1))
done
