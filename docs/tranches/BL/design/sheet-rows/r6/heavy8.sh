#!/usr/bin/env bash
# heavy8.sh: the checks over the head as it stands, one heavy run: the sheet, dialog, slider
# and _shared units and public-surface.spec.ts on rel4 and mb8 (two workers); round 6's
# test file over round 5's cut on that head (mb5h); vue-tsc on mb8; the package's unpacked
# figure on mb8 (r6/bytes.sh). The tree ends on mb8, clean.
#   guarded --timeout 45 -- bash r6/heavy8.sh
set -uo pipefail
R6="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6"
# The library build an earlier check left in the tree is of another branch; the units read dist/.
rm -rf "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/sr6/dist"
END_ON=mb8 bash "$R6/units-br.sh" rel4,mb8 tests/components/sheet tests/components/dialog tests/components/slider tests/components/_shared tests/public-surface.spec.ts > "$R6/readings/units-rel4-mb8.log" 2>&1
grep -E '^==|Test Files|Tests ' "$R6/readings/units-rel4-mb8.log"
bash "$R6/red.sh" mb8 mb5h tests/components/sheet/sheet-travel.test.ts > "$R6/readings/red-on-mb5h.log" 2>&1
tail -12 "$R6/readings/red-on-mb5h.log"
bash -c "source '$R6/lib.sh'; t \"\$T\" checkout -q mb8" && bash "$R6/tsc.sh" > "$R6/readings/tsc-mb8.log" 2>&1
cat "$R6/readings/tsc-mb8.log"
bash "$R6/bytes.sh" mb8 > "$R6/readings/bytes-mb8.log" 2>&1
tail -4 "$R6/readings/bytes-mb8.log"
