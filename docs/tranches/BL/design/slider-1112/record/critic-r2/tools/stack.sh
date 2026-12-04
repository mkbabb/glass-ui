#!/usr/bin/env bash
set -euo pipefail
S=/private/tmp/claude-504/s/988127592248/scratchpad
DS=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$DS/slider-1112/patches
T=$DS/slider-1112/trees/crit2-20
test -d $T/.git
six="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target"
ap() { if git -C $T apply --cached "$1" 2>/dev/null; then echo -n "ok "; elif git -C $T apply --cached -3 "$1" >/dev/null 2>&1; then echo -n "-3($(basename $1 .patch)) "; else echo -n "FAIL($(basename $1 .patch)) "; fi; }
run() { export GIT_INDEX_FILE=$S/idx-st; rm -f $GIT_INDEX_FILE; git -C $T read-tree base; for f in "$@"; do ap "$f"; done; echo; unset GIT_INDEX_FILE; }
mine=(); for m in $six; do mine+=("$P/$m.1120.patch"); done
echo "sheet-rows cure, then six:"; run $DS/sheet-rows/cure.patch "${mine[@]}"
echo "six, then sheet-rows cure:"; run "${mine[@]}" $DS/sheet-rows/cure.patch
echo "mb-08, then six:"; run $DS/sheet-rows/rows/mb-08.patch "${mine[@]}"
echo "six, then mb-08:"; run "${mine[@]}" $DS/sheet-rows/rows/mb-08.patch
echo "sheet-rows, r167.osr, r203.osr, six:"; run $DS/sheet-rows/cure.patch $DS/surfaces-1112/r167.over-sheet-rows.patch $DS/surfaces-1112/r203.over-sheet-rows.patch "${mine[@]}"
echo "six, sheet-rows, r167.osr, r203.osr:"; run "${mine[@]}" $DS/sheet-rows/cure.patch $DS/surfaces-1112/r167.over-sheet-rows.patch $DS/surfaces-1112/r203.over-sheet-rows.patch
echo "r167, r203, six:"; run $DS/surfaces-1112/r167.patch $DS/surfaces-1112/r203.patch "${mine[@]}"
echo "six, r167, r203:"; run "${mine[@]}" $DS/surfaces-1112/r167.patch $DS/surfaces-1112/r203.patch
echo "phone-register, six:"; run $DS/phone-register/cure.patch "${mine[@]}"
echo "six, phone-register:"; run "${mine[@]}" $DS/phone-register/cure.patch
