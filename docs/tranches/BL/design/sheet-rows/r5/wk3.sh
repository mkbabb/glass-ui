#!/usr/bin/env bash
# wk3.sh: one WebKit run of the detented sheet's leave cells (repin-leave's lf, wait, kwait,
# reopen and early) on the head and on MB-08 over row 203.
#   guarded --exclusive webkit --timeout 45 -- bash r5/wk3.sh
set -uo pipefail
R5="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5"
bash "$R5/run-rl.sh" mb6o webkit lf,wait,kwait,x
bash "$R5/run-rl.sh" rel webkit lf,wait,kwait,x
