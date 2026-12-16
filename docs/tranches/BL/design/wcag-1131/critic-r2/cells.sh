#!/usr/bin/env bash
# cells.sh <engine> <set>: serve dist-cbase and dist-ccure in turn and run probe.mjs on each;
# each server is stopped on exit. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r2; L=$C/logs; engine="$1"; set="$2"
[ -d "$T/.git" ] || exit 1
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
port=4741
for label in cbase ccure; do
  (cd "$T" && exec node node_modules/vite/bin/vite.js preview --config crit.config.ts --outDir "dist-$label" --host 127.0.0.1 --port $port --strictPort) > "$L/serve.$label.$engine.$set.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/crit/c2-harness.html" && break; sleep 0.5; done
  echo "$(date '+%F %T') probe $engine $set $label start" >> "$L/runs.log"
  (cd "$C" && node probe.mjs "$engine" "$label" "$port" "$L/probe.$label.$engine.$set.json" "$set") > "$L/probe.$label.$engine.$set.txt" 2>&1 || echo "probe rc=$?" >> "$L/probe.$label.$engine.$set.txt"
  echo "$(date '+%F %T') probe $engine $set $label done: $(grep -c '^alive' "$L/probe.$label.$engine.$set.txt" || true) alive, $(grep -c '^CRASH' "$L/probe.$label.$engine.$set.txt" || true) crash, $(grep -c '^ERROR' "$L/probe.$label.$engine.$set.txt" || true) error" >> "$L/runs.log"
  kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; SERVE_PID=
  port=$((port+1))
done
