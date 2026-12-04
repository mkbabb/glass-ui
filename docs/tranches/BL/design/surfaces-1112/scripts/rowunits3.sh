#!/bin/bash
# rowunits3.sh: each row's own test on its tree (green) and the same file on the base (red),
# through the guard, one light run at a time. The base's copies are removed after.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
B=$L/trees/b3
test "$(git -C "$B" rev-parse --show-toplevel)" = "$B"
run() { # tree tag file
    local T=$L/trees/$1
    ( cd "$T" && ~/.claude/guard/guarded --light --timeout 10 -- npx vitest run "$3" --maxWorkers=2 > "$L/readings/r3/$2.log" 2>&1 ) || echo "exit $?" >> "$L/readings/r3/$2.log"
    echo "$2: $(grep -E '^ +Tests ' "$L/readings/r3/$2.log" | head -1)"
}
for pair in "r68 tests/components/sheet/sheet-flush.test.ts" "r203 tests/components/sheet/sheet-refused.test.ts" "r64c tests/components/sheet/sheet-graded-edge.test.ts" "r65 tests/components/sheet/sheet-motion.test.ts" "lf2 tests/components/chip-stadium.test.ts" "r167 tests/components/sheet/sheet-detents.test.ts"; do
    set -- $pair
    run "$1-3" "$1-own-unit" "$2"
    saved=""
    if [ -e "$B/$2" ]; then saved=$(mktemp "$L/cache/keep.XXXX"); cp "$B/$2" "$saved"; fi
    cp "$L/trees/$1-3/$2" "$B/$2"
    run b3 "base-$1-own-unit" "$2"
    if [ -n "$saved" ]; then cp "$saved" "$B/$2"; rm "$saved"; else rm "$B/$2"; fi
done
git -C "$B" status --short -- src tests
