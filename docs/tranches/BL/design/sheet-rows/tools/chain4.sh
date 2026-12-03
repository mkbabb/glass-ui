#!/usr/bin/env bash
# chain4.sh: after the wheel amendment (tools/amend/run-amend.sh), the witness page rebuilt at
# base, cure0 (the cure before the amendment), wheel and cure with the shadow-root kind; the
# wheel cells again in both engines on base, cure0 and cure; then the bytes and the whole unit
# suite (chain2's two steps, stopped before they ran). Non-WebKit steps take the seat's lock
# before their guarded call; the WebKit step takes the WebKit lock first. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
while pgrep -f "$T/amend/run-amend.sh" > /dev/null; do sleep 5; done
cd /Users/mkbabb/Programming/glass-ui
step build-sr2 bash "$T/seat.sh" "$G" --timeout 20 -- bash "$T/build-sr.sh" base,cure0,wheel,cure
step wheel2-chromium bash "$T/seat.sh" "$G" --timeout 20 -- bash "$T/run-sr.sh" chromium 4600 sr2-wheel-chromium wheel "wheel=base,cure0,cure"
step wheel2-webkit "$G" --exclusive webkit --timeout 25 -- bash "$T/seat.sh" bash "$T/run-sr.sh" webkit 4601 sr2-wheel-webkit wheel "wheel=base,cure0,cure"
step bytes bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/bytes-sr.sh"
step units bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/unit-sr.sh"
echo "$(date +%T) chain4 done" >> "$LOG"
