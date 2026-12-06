#!/usr/bin/env bash
# units.sh <source branches,comma>: the cure's five row test files and the critic's
# k-attack2.test.ts, run over each source branch's src, two workers. The tree ends on rel, clean.
#   guarded --timeout 20 -- bash critic/r2/units.sh rel,wheel,armed,offscrim,handover,cure
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r2/lib.sh
FILES="tests/components/sheet/sheet-wheel.test.ts tests/components/sheet/sheet-armed-lost.test.ts tests/components/dialog/ModalOverlay.test.ts tests/components/sheet/sheet-handover.test.ts tests/components/sheet/sheet-floor-reopen.test.ts tests/components/sheet/k-attack2.test.ts"
[ -z "$(k "$K" status --porcelain)" ] || { echo "refused: $K is not clean" >&2; exit 9; }
finish() { k "$K" checkout -q -f rel; k "$K" clean -q -f -- tests >/dev/null; k "$K" status --short | head -3; }
trap finish EXIT
for b in ${1//,/ }; do
  k "$K" checkout -q -f "$b"
  for f in $FILES; do
    if [ "$(basename $f)" = k-attack2.test.ts ]; then cp "$CR/k-attack2.test.ts" "$K/$f"; else k "$K" show "cure:$f" > "$K/$f"; fi
  done
  echo "== $(date +%T) the cure's row tests and k-attack2 over $b's source ($(k "$K" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$K" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests " | sed -E 's/ [0-9]+ms$//' | grep -v "^ FAIL" | tail -80 ) || true
  k "$K" checkout -q -f "$b"; k "$K" clean -q -f -- tests >/dev/null
done
echo "== $(date +%T) done"
