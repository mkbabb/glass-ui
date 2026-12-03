#!/usr/bin/env bash
# run-amend2.sh: the slotted-list unit cell (amend-slot.sh) and the unit reads again
# (unit-wheel.sh), each behind the seat's lock. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
step amend-slot bash "$T/seat.sh" bash "$T/amend/amend-slot.sh"
step unit-wheel2 bash "$T/seat.sh" "$G" --light --timeout 15 -- bash "$T/amend/unit-wheel.sh"
