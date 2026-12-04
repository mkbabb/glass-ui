#!/bin/bash
# Sheet-rows' sheet suites on 88bb811f3 + phone-register + sheet-rows, then with each of this
# lane's sheet patches added alone, in tree x2.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$L/trees/x2
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
for add in none r85.over-sheet-rows r203.over-sheet-rows r167.over-sheet-rows r68 r65 r71; do
    git -C "$X" reset -q --hard HEAD
    git -C "$X" clean -qfd -e node_modules
    git -C "$X" apply "$D/phone-register/cure.patch"
    git -C "$X" apply "$D/sheet-rows/cure.patch"
    if [ "$add" != none ]; then git -C "$X" apply "$L/$add.patch"; fi
    echo "== $add"
    (cd "$X" && ~/.claude/guard/guarded --light -- npx vitest run tests/components/sheet --maxWorkers=2 2>&1) | grep -E "FAIL .*>|Tests  " | sort -u || true
done
git -C "$X" reset -q --hard HEAD
git -C "$X" clean -qfd -e node_modules
