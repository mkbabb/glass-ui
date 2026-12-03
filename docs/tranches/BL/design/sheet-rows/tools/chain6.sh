#!/usr/bin/env bash
# chain6.sh: the exits gate's sheet cells in chromium-phone again, in turns (base, cure, base,
# cure): t1 failed the press at open plus 120 ms on the base (19 of 20) and passed on the
# cure. Each run takes the seat's lock before its guarded call. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
for tag in t2 t3; do
    step "gate-$tag-base-chromium" bash "$T/seat.sh" "$G" --timeout 45 -- bash "$T/run-gate.sh" base chromium-phone "$tag"
    step "gate-$tag-cure-chromium" bash "$T/seat.sh" "$G" --timeout 45 -- bash "$T/run-gate.sh" cure chromium-phone "$tag"
done
echo "$(date +%T) chain6 done" >> "$LOG"
