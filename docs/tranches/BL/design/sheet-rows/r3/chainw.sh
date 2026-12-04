#!/usr/bin/env bash
# chainw.sh: round 3's WebKit steps after the first gate turn, each its own
# guarded --exclusive webkit call that then takes this seat's lock (seat.sh). A refused or
# stopped step is logged and the chain goes on; nothing is retried.
#   bash r3/chainw.sh   (in the background)
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"
cd "$SR"
step() {
    local name="$1"; shift
    "$G" --exclusive webkit "$@" > "$R3/readings/step-$name.log" 2>&1
    local rc=$?
    echo "$(date +%T) step $name exit $rc: $(grep -E 'REFUSED|refused|killed|timeout' "$R3/readings/step-$name.log" | head -2 | tr '\n' ' ')" >> "$L"
}
step w-rl-mb3 --timeout 40 -- bash "$R3/seat.sh" bash "$R3/run-rl.sh" mb3 webkit lf,wait,kwait,x
step w-rl-rel --timeout 40 -- bash "$R3/seat.sh" bash "$R3/run-rl.sh" rel webkit lf,wait,kwait,x
step gate-w2 --timeout 40 -- bash "$R3/seat.sh" bash "$R3/gate.sh" webkit-phone w2 mb3 rel
step w-r3b --timeout 30 -- bash "$R3/seat.sh" bash "$R3/run.sh" webkit 7845 w-r3b hold,rev r2mb,mb3
echo "$(date +%T) chainw done" >> "$L"
