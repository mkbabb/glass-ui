#!/usr/bin/env bash
# cells2.sh <engine> <set: all|dialog>: serve round 2's critic builds (dist-cbase, dist-ccure)
# in turn and run press.mjs on each, writing press.<label>.<engine>.<set>.*; in Chromium with
# set all, the look crops too. Run INSIDE a guarded run; each server is stopped on exit.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; C=$D/critic-r3; L=$C/logs; engine="$1"; set="$2"
test -d "$T/.git"
SERVE_PID=
trap '[ -n "$SERVE_PID" ] && { kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; }' EXIT
port=4797
for label in cbase ccure; do
  (cd "$T" && exec node node_modules/vite/bin/vite.js preview --config crit.config.ts --outDir "dist-$label" --host 127.0.0.1 --port $port --strictPort) > "$L/serve.$label.$engine.$set.log" 2>&1 &
  SERVE_PID=$!
  for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/crit/c2-harness.html" && break; sleep 0.5; done
  echo "$(date '+%F %T') press $engine $set $label start" >> "$L/runs.log"
  (cd "$C" && SET="$set" node press.mjs "$engine" "$label" "$port" "$L/press.$label.$engine.$set.json") > "$L/press.$label.$engine.$set.txt" 2>&1 || echo "probe rc=$?" >> "$L/press.$label.$engine.$set.txt"
  echo "$(date '+%F %T') press $engine $set $label done: $(grep -c '^alive' "$L/press.$label.$engine.$set.txt" || true) alive, $(grep -c '^CRASH' "$L/press.$label.$engine.$set.txt" || true) crash, $(grep -c '^ERROR' "$L/press.$label.$engine.$set.txt" || true) error" >> "$L/runs.log"
  if [ "$engine" = chromium ] && [ "$set" = all ]; then
    (cd "$C" && node look.mjs "$label" "$port" "$C/look") > "$L/look.$label.txt" 2>&1 || echo "look rc=$?" >> "$L/look.$label.txt"
    echo "$(date '+%F %T') look $label done: $(grep -c '^shot' "$L/look.$label.txt" || true) crops" >> "$L/runs.log"
  fi
  kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true; SERVE_PID=
  port=$((port+1))
done
