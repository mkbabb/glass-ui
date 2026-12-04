#!/usr/bin/env bash
# chainc2.sh: the write cells again with what each press lands on read for touch too
# (probe.mjs reads it after the touch starts), at open plus 90 ms, three of each, on r2mb and
# mb3; then the third gate turn in Chromium. As chainc.sh: seat first, then guarded.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"
cd "$SR"
step() {
    local name="$1"; shift
    bash "$R3/seat.sh" "$G" "$@" > "$R3/readings/step-$name.log" 2>&1
    echo "$(date +%T) step $name exit $?: $(grep -E 'REFUSED|refused|killed|timeout' "$R3/readings/step-$name.log" | head -2 | tr '\n' ' ')" >> "$L"
}
step c-r3c --timeout 30 -- env LEADS=90 REPS=3 bash "$R3/run.sh" chromium 7846 c-r3c write r2mb,mb3
step gate-c3 --timeout 40 -- bash "$R3/gate.sh" chromium-phone c3 rel mb3
echo "$(date +%T) chainc2 done" >> "$L"
