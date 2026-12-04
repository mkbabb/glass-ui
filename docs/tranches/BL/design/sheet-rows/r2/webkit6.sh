#!/usr/bin/env bash
# webkit6.sh: every WebKit step of the resumed round in one hold of the WebKit lock (run by
# chain6.sh under guarded --exclusive webkit): the exits gate's sheet cells in webkit-phone,
# the cure and the base in turns; then the films (ha, grab, hold, closeat) at base2 and cure5;
# rev and head at base2 and cure5; then the leave cells at base (whose sheet is base2's) and
# cure5. A step that fails is logged and the next runs. Log lines: r2/readings/chain.log (wk-).
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure5
step() { local name="$1"; shift; echo "$(date +%T) start wk-$name" >> "$LOG"
    "$@" >> "$R2/readings/step-wk-$name.log" 2>&1; local s=$?; echo "$(date +%T) end wk-$name: exit $s" >> "$LOG"; }
for pair in cure5:t1 base2:t1 cure5:t2 base2:t2 cure5:t3; do
    step "gate-${pair#*:}-${pair%%:*}" bash "$R2/gate.sh" "${pair%%:*}" webkit-phone "${pair#*:}"
done
step film5 bash "$R2/run.sh" webkit 4843 w-film5 ha,grab,hold,closeat base2,cure5
step rev5 bash "$R2/run.sh" webkit 4844 w-rev5 rev base2,cure5
step head5 bash "$R2/run.sh" webkit 4845 w-head5 head base2,cure5
step rl-base bash "$R2/run-rl.sh" base webkit lf,wait,kwait,x
step rl-cure5 bash "$R2/run-rl.sh" cure5 webkit lf,wait,kwait,x
