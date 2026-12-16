#!/usr/bin/env bash
# cells.sh <label> <port> <engine>... : serve dist-<label>, run tools/dock-cells.mjs for each
# engine, stop the server. Run INSIDE a guarded run (WebKit engines under --exclusive webkit).
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/tools/lib.sh
label="$1"; port="$2"; shift 2
serve "$label" "$port"
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
for engine in "$@"; do
  echo "$(date '+%F %T') cells $label${LOG_TAG:-} $engine start" >> "$L/runs.log"
  node "$D/tools/dock-cells.mjs" "$engine" "$label" "$port" "$L/cells.$label${LOG_TAG:-}.$engine.json" ${CELL_FILTER:-} > "$L/cells.$label${LOG_TAG:-}.$engine.txt" 2>&1 || echo "dock-cells $engine rc=$?" >> "$L/cells.$label${LOG_TAG:-}.$engine.txt"
  echo "$(date '+%F %T') cells $label${LOG_TAG:-} $engine done: $(grep -c '^CRASH' "$L/cells.$label${LOG_TAG:-}.$engine.txt") crash, $(grep -c '^alive' "$L/cells.$label${LOG_TAG:-}.$engine.txt") alive, $(grep -c '^ERROR' "$L/cells.$label${LOG_TAG:-}.$engine.txt") error" >> "$L/runs.log"
done
