#!/usr/bin/env bash
# cells.sh <label> <port> <set> <engine>... : serve dist-<label>, run tools/wcag-cells.mjs for
# each engine, stop the server. Run INSIDE a guarded run (WebKit under --exclusive webkit).
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
label="$1"; port="$2"; set="$3"; shift 3
serve "$label" "$port"
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
for engine in "$@"; do
  tag="$label.$set.$engine"
  echo "$(date '+%F %T') cells $tag start" >> "$L/runs.log"
  node "$D/tools/wcag-cells.mjs" "$engine" "$label" "$port" "$L/cells.$tag.json" "$set" > "$L/cells.$tag.txt" 2>&1 || echo "wcag-cells $engine rc=$?" >> "$L/cells.$tag.txt"
  echo "$(date '+%F %T') cells $tag done: $(grep -c '^alive' "$L/cells.$tag.txt") alive, $(grep -c '^CRASH' "$L/cells.$tag.txt") crash, $(grep -c '^ERROR' "$L/cells.$tag.txt") error" >> "$L/runs.log"
done
