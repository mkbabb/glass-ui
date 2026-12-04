#!/usr/bin/env bash
# cr-rl.sh: one Chromium run of the detented sheet's leave cells (repin-leave's lf, wait,
# kwait, reopen and early) on MB-08 over row 203, then on the head.
#   guarded --timeout 45 -- bash r5/cr-rl.sh
set -uo pipefail
R5="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5"
bash "$R5/run-rl.sh" mb6o chromium lf,wait,kwait,x
bash "$R5/run-rl.sh" rel chromium lf,wait,kwait,x
