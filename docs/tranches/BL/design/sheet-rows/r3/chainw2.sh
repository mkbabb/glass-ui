#!/usr/bin/env bash
# chainw2.sh: a second WebKit gate turn in place of w1, which this seat stopped at 04:52 before
# it ran (chain.log). As chainw.sh: guarded --exclusive webkit, then the seat.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"
cd "$SR"
"$G" --exclusive webkit --timeout 40 -- bash "$R3/seat.sh" bash "$R3/gate.sh" webkit-phone w3 rel mb3 > "$R3/readings/step-gate-w3.log" 2>&1
echo "$(date +%T) step gate-w3 exit $?: $(grep -E 'REFUSED|refused|killed|timeout' "$R3/readings/step-gate-w3.log" | head -2 | tr '\n' ' ')" >> "$L"
