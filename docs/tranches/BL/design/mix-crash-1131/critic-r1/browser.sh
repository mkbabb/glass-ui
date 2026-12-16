#!/usr/bin/env bash
# browser.sh <label> <port> <engine>... : serve trees/c1/dist-<label>, run cells.mjs for each
# engine, stop the server on exit. SPEC=1 also runs the release spec's edge tests in
# webkit-2311 against the same server. Run INSIDE one guarded run (WebKit under
# --exclusive webkit).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/c1
C=$D/critic-r1
L=$C/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
label="$1"; port="$2"; shift 2
(cd "$T" && CRIT_OUT="dist-$label" exec node node_modules/vite/bin/vite.js preview --config crit.config.ts \
  --host 127.0.0.1 --port "$port" --strictPort) > "$L/serve.$label.$port.txt" 2>&1 &
SERVE_PID=$!
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
for _ in $(seq 1 60); do
  curl -sf -o /dev/null -m 3 "http://127.0.0.1:$port/tests-visual/crit/crit-harness.html" && break
  sleep 0.5
done
for engine in "$@"; do
  echo "$(date '+%F %T') cells $label $engine start" >> "$L/runs.log"
  (cd "$T" && node "$C/cells.mjs" "$engine" "$label" "$port" "$L/cells.$label.$engine.json") > "$L/cells.$label.$engine.txt" 2>&1 \
    || echo "cells rc=$?" >> "$L/cells.$label.$engine.txt"
  echo "$(date '+%F %T') cells $label $engine done: $(grep -c '^CRASH' "$L/cells.$label.$engine.txt" || true) crash, $(grep -c '^alive' "$L/cells.$label.$engine.txt" || true) alive" >> "$L/runs.log"
done
if [ "${SPEC:-}" = 1 ]; then
  (cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$port" node node_modules/@playwright/test/cli.js test \
    -c tests-visual/release-11-0-2.config.ts tests-visual/release-11-0-2.spec.ts -g "edge ·" \
    --project=webkit-2311 --workers=1 --retries=0 --reporter=list) > "$L/spec.$label.webkit-2311.txt" 2>&1 || true
  echo "$(date '+%F %T') spec $label webkit-2311: $(grep -E '[0-9]+ (passed|failed|skipped)' "$L/spec.$label.webkit-2311.txt" | tr -s ' ' | tr '\n' ' ')" >> "$L/runs.log"
fi
