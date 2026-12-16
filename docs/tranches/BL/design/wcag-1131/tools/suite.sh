#!/usr/bin/env bash
# suite.sh <label>: the whole unit suite (vitest run, --maxWorkers=2) on the tree as it stands.
# Run INSIDE a guarded run.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
echo "$(date '+%F %T') suite $1 start ($(cat "$S" | xargs -n1 basename 2>/dev/null | tr '\n' ' '))" >> "$L/runs.log"
(cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 > "$L/unit.$1.full.txt" 2>&1) || true
echo "$(date '+%F %T') suite $1 done: $(grep -E '^ +(Test Files|Tests) ' "$L/unit.$1.full.txt" | tr -s ' ' | tr '\n' ';')" >> "$L/runs.log"
