#!/usr/bin/env bash
# chainc.sh: round 3's Chromium steps in order, each under its own guarded call that starts
# once this seat's lock is held (seat.sh outside guarded, so a step's clock starts when it
# runs). A refused or stopped step is logged and the chain goes on to the next; nothing is
# retried. Log: r3/readings/chain.log (one line a step) and r3/readings/chainc.log.
#   bash r3/chainc.sh   (in the background)
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"
cd "$SR"
step() {
    local name="$1"; shift
    bash "$R3/seat.sh" "$G" "$@" > "$R3/readings/step-$name.log" 2>&1
    local rc=$?
    echo "$(date +%T) step $name exit $rc: $(grep -E 'REFUSED|refused|killed|timeout' "$R3/readings/step-$name.log" | head -2 | tr '\n' ' ')" >> "$L"
}
step build-rl --timeout 30 -- bash "$R3/build-rl.sh" rel,mb3
step c-rl-rel --timeout 40 -- bash "$R3/run-rl.sh" rel chromium lf,wait,kwait,x
step c-rl-mb3 --timeout 40 -- bash "$R3/run-rl.sh" mb3 chromium lf,wait,kwait,x
step c-r3b --timeout 40 -- bash "$R3/run.sh" chromium 7844 c-r3b hold,holdtouch,ha,grab,rev r2mb,mb3
step gate-c1 --timeout 40 -- bash "$R3/gate.sh" chromium-phone c1 rel mb3
step gate-c2 --timeout 40 -- bash "$R3/gate.sh" chromium-phone c2 mb3 rel
echo "$(date +%T) chainc done" >> "$L"
