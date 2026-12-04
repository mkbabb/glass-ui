#!/usr/bin/env bash
# units.sh <branch> [paths...]: vitest (two workers) on trees/critic4 at <branch>, the given
# paths or the whole suite; then, with TYPECHECK=1, the typecheck. The tree ends on rel, clean.
#   guarded --timeout 40 -- bash critic4/units.sh mbo
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/lib.sh"
B="$1"; shift
finish() { t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
echo "== $(date +%T) units $B ($(t "$T" rev-parse --short HEAD)) ${*:-whole suite}"
cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests |Error:|AssertionError" | tail -80 || true
if [ "${TYPECHECK:-0}" = 1 ]; then
  echo "== $(date +%T) typecheck $B"
  ( node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && echo "src typecheck exit 0"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json && echo "test typecheck exit 0" ) 2>&1 | tail -20 || true
fi
echo "== $(date +%T) done"
