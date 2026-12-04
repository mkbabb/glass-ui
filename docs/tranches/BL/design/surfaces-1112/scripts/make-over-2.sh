#!/bin/bash
# Cuts rows 85, 203 and 167 over sheet-rows' cure.patch: <row>.over-sheet-rows.patch.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$LANE/trees/x2
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
for m in r85 r203 r167; do
    git -C "$X" checkout -q -- . && git -C "$X" clean -qfd -e node_modules
    git -C "$X" apply "$D/sheet-rows/cure.patch"
    git -C "$X" add -A
    git -C "$X" -c user.email=s@l -c user.name=s commit -qm sheet-rows
    git -C "$X" apply --3way "$LANE/$m.patch" > /dev/null 2>&1 || true
    python3 "$LANE/scripts/over-sheet-rows.py" "$X" "$m" > /dev/null
    if grep -rn "^<<<<<<<\|^>>>>>>>" "$X/src" > /dev/null; then echo "$m: conflict left"; exit 1; fi
    git -C "$X" add -A -- src tests
    git -C "$X" diff --cached HEAD -- src tests > "$LANE/$m.over-sheet-rows.patch"
    git -C "$X" reset -q --hard HEAD~1
    echo "$m.over-sheet-rows.patch: $(grep -c '^+++ ' "$LANE/$m.over-sheet-rows.patch") files"
done
git -C "$X" checkout -q -- . && git -C "$X" clean -qfd -e node_modules
