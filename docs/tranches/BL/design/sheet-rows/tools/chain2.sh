#!/usr/bin/env bash
# chain2.sh: the close films, the bytes and the whole unit suite, one after another. A step
# without WebKit takes the seat's lock before its guarded call, so it holds no guard slot while
# it waits; the WebKit step takes the WebKit lock first and the seat's inside it, as queue.sh's
# do, so the two chains cannot wait on each other. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd /Users/mkbabb/Programming/glass-ui
export REPEAT=2
step close-chromium bash "$T/seat.sh" "$G" --timeout 20 -- bash "$T/run-sr.sh" chromium 4596 close-chromium close
step close-webkit "$G" --exclusive webkit --timeout 20 -- bash "$T/seat.sh" bash "$T/run-sr.sh" webkit 4597 close-webkit close
unset REPEAT
step bytes bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/bytes-sr.sh"
step units bash "$T/seat.sh" "$G" --timeout 30 -- bash "$T/unit-sr.sh"
echo "$(date +%T) chain2 done" >> "$LOG"
