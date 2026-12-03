#!/usr/bin/env bash
# chain3.sh: after queue.sh and chain2.sh, the hold after a close on the swipe (Chromium) and
# script (WebKit) cells, read until it lets go: a modal detented sheet read 'hidden' 800 ms
# after its close in WebKit's script cells on both builds. Log: readings/queue.log
set -uo pipefail
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools"
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/readings"
G="$HOME/.claude/guard/guarded"; LOG="$R/queue.log"
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$LOG.$name" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
while pgrep -f "$T/queue.sh" > /dev/null || pgrep -f "$T/chain2.sh" > /dev/null; do sleep 10; done
cd /Users/mkbabb/Programming/glass-ui
export KINDS=det,detm,sidem
step letgo-chromium bash "$T/seat.sh" "$G" --timeout 20 -- bash "$T/run-sr.sh" chromium 4598 letgo-chromium swipe
step letgo-webkit "$G" --exclusive webkit --timeout 20 -- bash "$T/seat.sh" bash "$T/run-sr.sh" webkit 4599 letgo-webkit script
echo "$(date +%T) chain3 done" >> "$LOG"
