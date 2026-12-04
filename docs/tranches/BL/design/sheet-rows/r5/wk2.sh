#!/usr/bin/env bash
# wk2.sh: one WebKit run: the select cell at 220 and 300 ms (sel2) on rel and mb6o, then the
# exits gate's sheet cells in webkit-phone on mb6o, then rel.
#   guarded --exclusive webkit --timeout 40 -- bash r5/wk2.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
bash "$R5/run.sh" webkit 7894 w-sel2 sel2 rel,mb6o
bash "$R5/gate.sh" webkit-phone w1 mb6o rel
