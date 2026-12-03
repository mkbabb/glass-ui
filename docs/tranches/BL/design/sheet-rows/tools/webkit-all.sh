#!/usr/bin/env bash
# webkit-all.sh: every WebKit step of the round in one hold of the machine-wide WebKit lock,
# run inside `guarded --exclusive webkit` and the seat's lock: the detented sheet's leave cells
# (base, cure), the exits gate's sheet cells in webkit-phone (base, cure), the wheel cells on
# base, cure0 and cure (with `sideshadow`), and the hold after a close in script order.
# A failing step is logged and the next runs. Log: readings/queue.log (prefix wk-)
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start wk-$name" >> "$LOG"
    "$@" >> "$LOG.wk-$name" 2>&1; local s=$?; echo "$(date +%T) end wk-$name: exit $s" >> "$LOG"; }
step rl-base bash "$T/run-rl.sh" base webkit lf,wait,kwait,x
step rl-cure bash "$T/run-rl.sh" cure webkit lf,wait,kwait,x
step gate-base bash "$T/run-gate.sh" base webkit-phone t1
step gate-cure bash "$T/run-gate.sh" cure webkit-phone t1
step wheel2 bash "$T/run-sr.sh" webkit 4601 sr2-wheel-webkit wheel "wheel=base,cure0,cure"
step letgo env KINDS=det,detm,sidem bash "$T/run-sr.sh" webkit 4599 letgo-webkit script
