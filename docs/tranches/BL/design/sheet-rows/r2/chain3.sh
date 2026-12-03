#!/usr/bin/env bash
# chain3.sh: after chain.sh, the exits gate's rise cell alone in chromium-phone, round 1's cure
# and cure2 in turns, then the base, with every tap kept (r2/diag.sh). Log: r2/readings/chain.log
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"; R2="$SR/r2"
G="$HOME/.claude/guard/guarded"; LOG="$R2/readings/chain.log"
export HOME_BRANCH=cure2
while kill -0 "${1:-0}" 2>/dev/null; do sleep 15; done
step() { local name="$1"; shift; echo "$(date +%T) start $name" >> "$LOG"
    "$@" >> "$R2/readings/step-$name.log" 2>&1; local s=$?; echo "$(date +%T) end $name: exit $s" >> "$LOG"; }
cd "$SR"
for pair in cure:d1 cure2:d1 cure:d2 cure2:d2 base:d1; do
    step "diag-${pair#*:}-${pair%%:*}" "$G" --timeout 20 -- bash "$R2/diag.sh" "${pair%%:*}" chromium-phone "${pair#*:}"
done
echo "$(date +%T) chain3 done" >> "$LOG"
