#!/usr/bin/env bash
# cells.sh: sheet-travel.test.ts on mb9 (the cure), then mb9's file over mb's source (round 6's
# cut, for the red check of the two new cells), two workers. A check by prettier on the two changed
# files was dropped: prettier is not in node_modules. The tree ends on mb9, clean. A light run.
#   guarded --light -- bash r9/cells.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
finish() { t "$T" checkout -q -f mb9; t "$T" status --short | head -3; }
trap finish EXIT
F=tests/components/sheet/sheet-travel.test.ts
t "$T" checkout -q mb9
echo "== $(date +%T) $F on mb9 ($(t "$T" rev-parse --short HEAD))"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F" 2>&1 | grep -E "×|FAIL|Test Files|Tests |AssertionError" | tail -20 ) || true
t "$T" checkout -q mb
t "$T" checkout -q mb9 -- "$F"
echo "== $(date +%T) $F from mb9 over mb ($(t "$T" rev-parse --short mb))"
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$F" 2>&1 | grep -E "✓|×|FAIL|Test Files|Tests |AssertionError" | grep -v "✓" | tail -20 ) || true
echo "== $(date +%T) done"
