#!/bin/bash
# Cuts rows 85, 203 and 167 over one snapshot of sheet-rows' cure.patch, by script only:
# <row>.over-sheet-rows.patch. The snapshot stays in readings/ for the record.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$LANE/trees/x2
SNAP=$LANE/readings/r2/sheet-rows-cure.b857b010.patch
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
test -f "$SNAP"
shasum -a 256 "$SNAP"
for m in r85 r203 r167; do
    git -C "$X" reset -q --hard HEAD
    git -C "$X" clean -qfd -e node_modules
    git -C "$X" apply "$SNAP"
    git -C "$X" add -A
    git -C "$X" -c user.email=s@l -c user.name=s commit -qm sheet-rows
    git -C "$X" apply --3way "$LANE/$m.patch" > /dev/null 2>&1 || true
    python3 "$LANE/scripts/over-sheet-rows-r2.py" "$X" "$m" > /dev/null
    if [ "$m" = r167 ]; then python3 "$LANE/scripts/edit-167-tests-over.py" "$X"; fi
    if grep -rn "^<<<<<<<\|^>>>>>>>" "$X/src" "$X/tests" > /dev/null; then echo "$m: conflict left"; exit 1; fi
    git -C "$X" add -A -- src tests
    git -C "$X" diff --cached HEAD -- src tests > "$LANE/$m.over-sheet-rows.patch"
    git -C "$X" reset -q --hard HEAD~1
    echo "$m.over-sheet-rows.patch: $(grep -c '^+++ ' "$LANE/$m.over-sheet-rows.patch") files, $(wc -l < "$LANE/$m.over-sheet-rows.patch" | tr -d ' ') lines"
done
git -C "$X" reset -q --hard HEAD
git -C "$X" clean -qfd -e node_modules
