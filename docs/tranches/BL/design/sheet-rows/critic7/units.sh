#!/usr/bin/env bash
# units.sh: the sheet, dialog, slider and _shared folders and public-surface.spec.ts on rel and
# mb (two workers), then round 6's sheet-travel.test.ts over round 5's source on this head (mb5),
# for its two new cells. The tree ends on mb, clean. One heavy run.
#   guarded --timeout 30 -- bash critic7/units.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f mb; t "$T" status --short | head -3; }
trap finish EXIT
for b in rel mb; do
  t "$T" checkout -q "$b"
  echo "== $(date +%T) units $b ($(t "$T" rev-parse --short HEAD), tree $(t "$T" rev-parse --short 'HEAD^{tree}'))"
  ( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog tests/components/slider tests/components/_shared tests/public-surface.spec.ts 2>&1 | grep -E "✗|×|FAIL|Test Files|Tests " | tail -40 ) || true
done
t "$T" checkout -q mb5
t "$T" checkout -q mb -- tests/components/sheet/sheet-travel.test.ts
echo "== $(date +%T) sheet-travel.test.ts from mb over mb5 ($(t "$T" rev-parse --short mb5))"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/sheet-travel.test.ts 2>&1 | grep -E "×|Test Files|Tests " | tail -12 ) || true
echo "== $(date +%T) done"
