#!/usr/bin/env bash
# critic-cells.sh <branch>: round 3's critic's two cells as written (critic3/hold-second-press.cells.ts,
# after sheet-travel.test.ts's first 130 lines), run untracked at <branch>, then removed.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
B="$1"
F="$T/tests/components/sheet/critic3-hold-second-press.test.ts"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
finish() { rm -f "$F"; t "$T" status --short | head -3; }
trap finish EXIT
t "$T" show "$B":tests/components/sheet/sheet-travel.test.ts | sed -n '1,130p' > "$F"
cat "$SR/critic3/hold-second-press.cells.ts" >> "$F"
echo "== critic3's cells at $B"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/critic3-hold-second-press.test.ts 2>&1 | grep -E '✓|✗|×|FAIL|AssertionError|expected|Tests |Test Files|toEqual|\+|\-  ' | head -40
