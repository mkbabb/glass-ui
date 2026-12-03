#!/usr/bin/env bash
# webkit.sh: every WebKit step of the round in one hold of the WebKit lock (run by chain.sh
# under guarded --exclusive webkit): the exits gate's sheet cells in webkit-phone in turns
# (the cure five times, the base twice), then the films, then the leave cells (base's and cure2's
# builds stand for base2's and cure4's there: the sheet's files are the same, and the hold, the
# one change since cure2, a close never takes). Log lines go to r2/readings/chain.log (prefix wk-).
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"; LOG="$R2/readings/chain.log"
step() { local name="$1"; shift; echo "$(date +%T) start wk-$name" >> "$LOG"
    "$@" >> "$R2/readings/step-wk-$name.log" 2>&1; local s=$?; echo "$(date +%T) end wk-$name: exit $s" >> "$LOG"; }
for pair in cure4:t1 base2:t1 cure4:t2 cure4:t3 base2:t2 cure4:t4 cure4:t5; do
    step "gate-${pair#*:}-${pair%%:*}" bash "$R2/gate.sh" "${pair%%:*}" webkit-phone "${pair#*:}"
done
step film bash "$R2/run.sh" webkit 4833 w-film ha,grab,hold,closeat base2,cure4
step rev bash "$R2/run.sh" webkit 4834 w-rev rev cure4
step head bash "$R2/run.sh" webkit 4835 w-head head base2,cure4
step rl-base bash "$R2/run-rl.sh" base webkit lf,wait,kwait,x
step rl-cure2 bash "$R2/run-rl.sh" cure2 webkit lf,wait,kwait,x
