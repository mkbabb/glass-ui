#!/usr/bin/env bash
# dbg.sh <labels>: serves trees/s1-dist and runs tools/dbg-handover.mjs on each label; stops the server on exit.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
node "$REC/tools/serve.mjs" "$TREES/s1-dist" 5193 > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
for l in ${1//,/ }; do node "$REC/tools/dbg-handover.mjs" 5193 "$l" "${2:-}"; done
