#!/usr/bin/env bash
# chain7.sh: the exits gate's sheet cells in webkit-phone again, in turns (base, cure, base,
# cure): t1 failed the press at open plus 120 ms on the cure (18 of 20) and passed on the base.
# Waits for webkit-all.sh's hold to end, then runs the four turns in one hold of the
# machine-wide WebKit lock, taking the seat's lock inside it. Log: readings/queue.log (wk-)
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
until grep -q 'end webkit-all' "$LOG"; do sleep 10; done
cd /Users/mkbabb/Programming/glass-ui
echo "$(date +%T) start wk-gate-turns" >> "$LOG"
"$G" --exclusive webkit --timeout 30 -- bash "$T/seat.sh" bash -c '
  T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
  R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
  for tag in t2 t3; do
    for b in base cure; do
      bash "$T/run-gate.sh" "$b" webkit-phone "$tag"; echo "$(date +%T) end wk-gate-$tag-$b: exit $?" >> "$R/queue.log"
    done
  done' >> "$LOG.wk-gate-turns" 2>&1
echo "$(date +%T) end wk-gate-turns: exit $?" >> "$LOG"
