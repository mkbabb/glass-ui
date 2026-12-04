#!/usr/bin/env bash
# units-br.sh <branches> [paths...]: vitest (two workers) on trees/sr6 at each branch (comma
# list), the given paths or the whole suite; TYPECHECK=1 adds vue-tsc. Ends on mb7o, clean.
#   guarded --timeout 30 -- bash r6/units-br.sh mb7o,mb7,mb7s tests/components/sheet tests/components/dialog
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
BRS="$1"; shift
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f "${END_ON:-mb7o}"; t "$T" status --short | head -3; }
trap finish EXIT
for b in ${BRS//,/ }; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) units $b ($(t "$T" rev-parse --short HEAD), tree $(t "$T" rev-parse --short 'HEAD^{tree}')) ${*:-whole suite}"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests |AssertionError" | tail -60 ) || true
  if [ "${TYPECHECK:-0}" = 1 ]; then
    echo "== $(date +%T) typecheck $b"
    ( cd "$T" && { node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && echo "src typecheck exit 0"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json && echo "test typecheck exit 0"; } 2>&1 | tail -12 ) || true
  fi
done
echo "== $(date +%T) done"
