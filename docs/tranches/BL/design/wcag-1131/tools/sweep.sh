#!/usr/bin/env bash
# sweep.sh <label> <port> <engine>... : serve dist-<label>, run tools/sweep.mjs for each
# engine, stop the server. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
label="$1"; port="$2"; shift 2
# SWEEP_ARGS: edges inks themes, passed through; SWEEP_TAG names the output
serve "$label" "$port"
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
for engine in "$@"; do
  tag="$label.$engine${SWEEP_TAG:+.$SWEEP_TAG}"
  echo "$(date '+%F %T') sweep $tag start" >> "$L/runs.log"
  node "$D/tools/sweep.mjs" "$engine" "$label" "$port" "$L/sweep.$tag.json" ${SWEEP_ARGS:-} > "$L/sweep.$tag.txt" 2>&1 || echo "sweep $engine rc=$?" >> "$L/sweep.$tag.txt"
  echo "$(date '+%F %T') sweep $tag done: $(grep -c '^alive' "$L/sweep.$tag.txt") alive, $(grep -c '^CRASH' "$L/sweep.$tag.txt") crash, $(grep -c '^ERROR' "$L/sweep.$tag.txt") error" >> "$L/runs.log"
done
