#!/usr/bin/env bash
# units-br.sh <branches> [paths...]: vitest (two workers) on trees/critic5 at each branch.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
BRS="$1"; shift
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f rel; t "$T" status --short | head -3; }
trap finish EXIT
for b in ${BRS//,/ }; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) units $b ($(t "$T" rev-parse --short 'HEAD^{tree}')) ${*:-whole suite}"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@" 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests |AssertionError" | tail -40 ) || true
done
echo "== $(date +%T) done"
