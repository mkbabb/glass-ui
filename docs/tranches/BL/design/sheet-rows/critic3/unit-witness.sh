#!/usr/bin/env bash
# unit-witness.sh <branch>: writes critic3's two hold cells (critic3/hold-second-press.cells.ts,
# after sheet-travel.test.ts's harness) into trees/critic3 at <branch> as an untracked test,
# runs it, and removes it; the tree ends on rel, clean.
#   guarded --light --timeout 10 -- bash critic3/unit-witness.sh mb08
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
B="$1"
F="$T/tests/components/sheet/critic3-hold-second-press.test.ts"
finish() { rm -f "$F"; t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
t "$T" show mb08:tests/components/sheet/sheet-travel.test.ts | sed -n '1,130p' > "$F"
cat "$C3/hold-second-press.cells.ts" >> "$F"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/critic3-hold-second-press.test.ts 2>&1 | tail -60
