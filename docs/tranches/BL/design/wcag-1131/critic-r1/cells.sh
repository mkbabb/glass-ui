#!/usr/bin/env bash
# cells.sh <engine>: serve dist-cbase and dist-ccure in turn and run probe.mjs on each;
# each server is stopped on exit. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r1; L=$C/logs; engine="$1"
[ -d "$T/.git" ] || exit 1
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
port=4721
for label in cbase ccure; do
  (cd "$T" && CRIT_OUT="dist-$label" exec node node_modules/vite/bin/vite.js preview --config crit.config.ts --host 127.0.0.1 --port $port --strictPort) > "$L/serve.$label.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/crit/crit-harness.html" && break; sleep 0.5; done
  echo "$(date '+%F %T') probe $engine $label start" >> "$L/runs.log"
  (cd "$C" && node probe.mjs "$engine" "$label" "$port" "$L/probe.$label.$engine${SET:+.$SET}.json" "${SET:-all}") > "$L/probe.$label.$engine${SET:+.$SET}.txt" 2>&1 || echo "probe rc=$?" >> "$L/probe.$label.$engine${SET:+.$SET}.txt"
  echo "$(date '+%F %T') probe $engine $label done: $(grep -c '^alive' "$L/probe.$label.$engine${SET:+.$SET}.txt") alive, $(grep -c '^CRASH' "$L/probe.$label.$engine${SET:+.$SET}.txt") crash, $(grep -c '^ERROR' "$L/probe.$label.$engine${SET:+.$SET}.txt") error" >> "$L/runs.log"
  kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; SERVE_PID=
  port=$((port+1))
done
