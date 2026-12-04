#!/usr/bin/env bash
# units.sh [paths...]: vitest (two workers) on trees/sr6 as it stands (the branch checked out,
# with any working changes), the given paths or the whole suite; TYPECHECK=1 adds vue-tsc.
#   guarded --light --timeout 15 -- bash r6/units.sh tests/components/sheet
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
echo "== $(date +%T) units $(t "$T" branch --show-current) ($(t "$T" rev-parse --short HEAD)), changes: $(t "$T" status --porcelain | wc -l | tr -d ' ') ${*:-whole suite}"
cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests |Error:|AssertionError|expected" | tail -80 || true
if [ "${TYPECHECK:-0}" = 1 ]; then
  echo "== $(date +%T) typecheck"
  ( node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && echo "src typecheck exit 0"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json && echo "test typecheck exit 0" ) 2>&1 | tail -20 || true
fi
echo "== $(date +%T) done"
