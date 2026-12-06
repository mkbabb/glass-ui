#!/usr/bin/env bash
# cells.sh <test branch> <files,comma> <source branches,comma>: the test files as they stand on
# <test branch>, run over each source branch's src (the red and green read), two workers.
# The tree ends on rel, clean.
#   guarded --light -- bash tools/r2/cells.sh handover tests/components/sheet/sheet-handover.test.ts rel,h1,handover
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2/lib.sh
tb=$1; files=${2//,/ }; srcs=${3//,/ }
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f rel; t "$T" clean -q -f -- tests >/dev/null; t "$T" status --short | head -3; }
trap finish EXIT
for b in $srcs; do
  t "$T" checkout -q -f "$b"
  for f in $files; do t "$T" show "$tb:$f" > "$T/$f"; done
  echo "== $(date +%T) $files from $tb over $b's source ($(t "$T" rev-parse --short=12 "$b^{tree}"))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $files 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests " | sed -E 's/ [0-9]+ms$//' | tail -40 ) || true
  t "$T" checkout -q -f "$b"; t "$T" clean -q -f -- tests >/dev/null
done
echo "== $(date +%T) done"
