#!/usr/bin/env bash
# wk-rl.sh: one WebKit run of the detented sheet's leave cells (repin-leave's lf, wait,
# kwait, reopen and early) on MB-08 over the head as it stands (mb8), then on the head (rel4).
#   guarded --exclusive webkit --timeout 45 -- bash r6/wk-rl.sh
set -uo pipefail
R6="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6"
bash "$R6/run-rl.sh" mb8 webkit lf,wait,kwait,x
bash "$R6/run-rl.sh" rel4 webkit lf,wait,kwait,x
