#!/usr/bin/env bash
# unit-witness.sh <branch>: writes the round-4 critic's cell (critic4/close-lifts-scrim.cells.ts,
# after sheet-travel.test.ts's harness) into trees/critic4 at <branch> as an untracked test,
# runs it, and removes it; the tree ends on rel, clean.
#   guarded --light --timeout 10 -- bash critic4/unit-witness.sh mbo
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/lib.sh"
B="$1"
F="$T/tests/components/sheet/critic4-close-lifts-scrim.test.ts"
finish() { rm -f "$F"; t "$T" checkout -q rel; t "$T" status --short | head -3; }
trap finish EXIT
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q "$B"
t "$T" show "$B:tests/components/sheet/sheet-travel.test.ts" | sed -n '1,130p' > "$F"
cat "$C4/close-lifts-scrim.cells.ts" >> "$F"
cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet/critic4-close-lifts-scrim.test.ts 2>&1 | tail -40
