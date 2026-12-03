#!/usr/bin/env bash
# chain5.sh: the round's remaining runs. The Chromium steps first, each taking the seat's lock
# before its guarded call; then every WebKit step in one guarded --exclusive webkit call
# (webkit-all.sh) that takes the seat inside the WebKit lock. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
step gate-t1-base-chromium bash "$T/seat.sh" "$G" --timeout 45 -- bash "$T/run-gate.sh" base chromium-phone t1
step gate-t1-cure-chromium bash "$T/seat.sh" "$G" --timeout 45 -- bash "$T/run-gate.sh" cure chromium-phone t1
step bytes bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/bytes-sr.sh"
step units bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/unit-sr.sh"
step letgo-chromium bash "$T/seat.sh" "$G" --timeout 15 -- env KINDS=det,detm,sidem bash "$T/run-sr.sh" chromium 4598 letgo-chromium swipe
step webkit-all "$G" --exclusive webkit --timeout 90 -- bash "$T/seat.sh" bash "$T/webkit-all.sh"
echo "$(date +%T) chain5 done" >> "$LOG"
