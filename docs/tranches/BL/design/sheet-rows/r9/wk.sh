#!/usr/bin/env bash
# wk.sh: one WebKit run (one lock): the witness cells (r9/probes.sh webkit), the exits gate's
# sheet cells in webkit-phone on mb9 (r9/gate.sh), then the detented sheet's leave cells on mb9
# (r9/run-rl.sh mb9 webkit).
#   guarded --exclusive webkit --timeout 45 -- bash r9/wk.sh
set -uo pipefail
R9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9"
bash "$R9/probes.sh" webkit 7312 w
bash "$R9/gate.sh" webkit-phone g1 mb9
bash "$R9/run-rl.sh" mb9 webkit lf,wait,kwait,x
