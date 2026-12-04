#!/bin/bash
# Each neighbour patch (sheet-rows' cure.patch as the ded6d08c snapshot) alone on 88bb811f3, then each of this lane's patches after it and before it.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$LANE/trees/x2
if [ ! -d "$X" ]; then bash "$LANE/mktree.sh" 88bb811f3 x2 > /dev/null; fi
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
reset() { git -C "$X" checkout -q -- . && git -C "$X" clean -qfd -e node_modules; }
ok() { if git -C "$X" apply --check "$1" 2> /dev/null; then echo yes; else echo NO; fi; }
NEIGHBOURS=(
    "$LANE/readings/sheet-rows-cure.ded6d08c.patch"
    "$D/sheet-rows/rows/g-hs-3.patch"
    "$D/sheet-rows/rows/g-hf-scroll-1.patch"
    "$D/sheet-rows/rows/mb-08.patch"
    "$D/phone-register/cure.patch"
)
for p in "$D"/ports-1112/patches/*.patch; do
    if grep -q '^+++ b/src/components/\(sheet\|dialog\)/' "$p"; then NEIGHBOURS+=("$p"); fi
done
MINE=(r85 r68 r203 r167 r67 r65 r71 r218 r86)
printf "neighbour\talone"
for m in "${MINE[@]}"; do printf "\t%s after\t%s before" "$m" "$m"; done
echo
for n in "${NEIGHBOURS[@]}"; do
    reset
    alone=$(ok "$n")
    printf "%s\t%s" "$(basename "$(dirname "$n")")/$(basename "$n")" "$alone"
    for m in "${MINE[@]}"; do
        reset
        if [ "$alone" = yes ]; then git -C "$X" apply "$n"; a=$(ok "$LANE/$m.patch"); else a=-; fi
        reset
        git -C "$X" apply "$LANE/$m.patch"
        b=$(ok "$n")
        printf "\t%s\t%s" "$a" "$b"
    done
    echo
done
reset
