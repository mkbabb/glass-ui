#!/usr/bin/env bash
# stack-light.sh <tree> [<tree>...] (round 8 build seat): the type-check and the stack's suites,
# each its own `guarded --light` call (a type-check or one unit file), so they run while the
# disk flag holds heavy runs. Prints one line per call and a total per tree.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
G=~/.claude/guard/guarded
SUITES=(
    tests/components/ui/data-table/DataTable.test.ts
    tests/composables/useSpring.test.ts
    tests/composables/useSpringMount.test.ts
    tests/components/sheet/sheet-detent-clock.test.ts
    tests/components/sheet/sheet-motion.test.ts
    tests/components/dialog/dialog-attrs.test.ts
    tests/components/dialog/dialog-held-close.test.ts
    tests/components/dialog/dialog-spring.test.ts
    tests/components/dialog/ModalOverlay.test.ts
    tests/components/_shared/held-leave.test.ts
    tests/components/sheet/sheet-root.test.ts
)
for tree in "$@"; do
    D="$ITEM/trees/$tree"
    [ -d "$D/.git" ] || { echo "no tree $tree" >&2; continue; }
    $G --light --timeout 10 -- "$HERE/one.sh" "$tree" "stack-$tree-types" types 2>&1 | tail -1
    pass=0; fail=0
    i=0
    for s in "${SUITES[@]}"; do
        i=$((i + 1))
        [ -f "$D/$s" ] || continue
        line=$($G --light --timeout 10 -- "$HERE/one.sh" "$tree" "stack-$tree-$i" "$s" 2>&1 | tail -1)
        echo "$line"
        p=$(echo "$line" | grep -oE '[0-9]+ passed' | grep -oE '[0-9]+' || echo 0)
        f=$(echo "$line" | grep -oE '[0-9]+ failed' | grep -oE '[0-9]+' || echo 0)
        pass=$((pass + ${p:-0})); fail=$((fail + ${f:-0}))
    done
    echo "TOTAL $tree passed=$pass failed=$fail"
done
