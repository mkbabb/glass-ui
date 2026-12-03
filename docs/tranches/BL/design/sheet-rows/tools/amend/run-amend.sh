#!/usr/bin/env bash
# run-amend.sh: the wheel amendment and its unit reads, each behind the seat's lock (the unit
# run guarded --light, as one unit file and one folder). Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
step amend-wheel bash "$T/seat.sh" bash "$T/amend/amend-wheel.sh"
step unit-wheel bash "$T/seat.sh" "$G" --light --timeout 15 -- bash "$T/amend/unit-wheel.sh"
