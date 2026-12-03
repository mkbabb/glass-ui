#!/usr/bin/env bash
# queue.sh: this round's heavy runs after the Chromium witnesses, one after another, each its
# own guarded call (WebKit under --exclusive webkit) behind the seat's lock. A refused or failed
# step is logged and the queue goes on; nothing is retried. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
G="$HOME/.claude/guard/guarded"
LOG="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
step sr-webkit "$G" --exclusive webkit --timeout 40 -- bash "$T/seat.sh" bash "$T/run-sr.sh" webkit 4594 sr-webkit head,wheel,script
step build-rl "$G" --timeout 30 -- bash "$T/seat.sh" bash "$T/build-rl.sh" "base cure"
step rl-base-chromium "$G" --timeout 45 -- bash "$T/seat.sh" bash "$T/run-rl.sh" base chromium lf,wait,kwait,x
step rl-cure-chromium "$G" --timeout 45 -- bash "$T/seat.sh" bash "$T/run-rl.sh" cure chromium lf,wait,kwait,x
step rl-base-webkit "$G" --exclusive webkit --timeout 45 -- bash "$T/seat.sh" bash "$T/run-rl.sh" base webkit lf,wait,kwait,x
step rl-cure-webkit "$G" --exclusive webkit --timeout 45 -- bash "$T/seat.sh" bash "$T/run-rl.sh" cure webkit lf,wait,kwait,x
step gate-t1-base-chromium "$G" --timeout 45 -- bash "$T/seat.sh" bash "$T/run-gate.sh" base chromium-phone t1
step gate-t1-cure-chromium "$G" --timeout 45 -- bash "$T/seat.sh" bash "$T/run-gate.sh" cure chromium-phone t1
step gate-t1-base-webkit "$G" --exclusive webkit --timeout 45 -- bash "$T/seat.sh" bash "$T/run-gate.sh" base webkit-phone t1
step gate-t1-cure-webkit "$G" --exclusive webkit --timeout 45 -- bash "$T/seat.sh" bash "$T/run-gate.sh" cure webkit-phone t1
echo "$(date +%T) queue done" >> "$LOG"
