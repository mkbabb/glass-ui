#!/usr/bin/env bash
# units.sh <branch>: the sheet and dialog unit folders, then the typecheck, on trees/critic3 at
# <branch>; the tree ends on rel, clean.
#   guarded --timeout 20 -- bash critic3/units.sh mb08
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
B="$1"
finish() { t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
echo "== $(date +%T) units $B ($(t "$T" rev-parse --short HEAD))"
cd "$T"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog 2>&1 | grep -E "✓|✗|×|FAIL|Test Files|Tests |passed|failed" | tail -40 || true
echo "== $(date +%T) typecheck $B"
( node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json ) 2>&1 | tail -20 && echo "typecheck exit 0" || echo "typecheck failed"
