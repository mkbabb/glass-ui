#!/usr/bin/env bash
# spec.sh <label> <port> <project>... : serve dist-<label>, run the tree's
# tests-visual/release-11-0-2.spec.ts edge tests ("edge ·") under its own
# release-11-0-2.config.ts, one worker, no retries, for each project; stop the server.
# Run INSIDE a guarded run (WebKit projects under --exclusive webkit).
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/tools/lib.sh
label="$1"; port="$2"; shift 2
serve "$label" "$port"
trap 'kill $SERVE_PID 2>/dev/null || true; wait $SERVE_PID 2>/dev/null || true' EXIT
for project in "$@"; do
  out="$L/spec.$label.$project"
  (cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$port" PI_REPORT="$out.json" \
    node node_modules/@playwright/test/cli.js test -c tests-visual/release-11-0-2.config.ts \
    tests-visual/release-11-0-2.spec.ts -g "edge ·" --project="$project" --workers=1 --retries=0) > "$out.txt" 2>&1 || true
  echo "$(date '+%F %T') spec $label $project: $(grep -E '[0-9]+ (passed|failed|skipped|did not run)' "$out.txt" | tr -s ' ' | tr '\n' ' ')" >> "$L/runs.log"
done
