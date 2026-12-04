#!/usr/bin/env bash
# chainc3.sh: the Chromium steps left when chainc2.sh and post.sh were stopped (04:41) to let
# a WebKit step take the seat: the typecheck at rel and mb3, the whole unit suite at mb3, the
# write cells again with touch read (LEADS=90, REPS=3), and the third gate turn. As
# chainc.sh: seat first (seat.sh, which yields to a waiting WebKit step), then guarded.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"
cd "$SR"
step() {
    local name="$1"; shift
    bash "$R3/seat.sh" "$G" "$@" > "$R3/readings/$name.log" 2>&1
    echo "$(date +%T) step $name exit $?: $(grep -E 'REFUSED|refused|killed|timeout|Test Files|Tests |src exit|test exit' "$R3/readings/$name.log" | head -4 | tr -s ' ' | tr '\n' ';')" >> "$L"
}
for b in rel mb3; do
    step "tsc-$b" --light --timeout 15 -- bash -c "source '$R3/lib.sh'; t \"\$T\" checkout -q $b; cd \"\$T\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo \"src exit \$?\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo \"test exit \$?\"; t \"\$T\" checkout -q mb3"
done
step unit-mb3 --timeout 40 -- bash -c "source '$R3/lib.sh'; t \"\$T\" checkout -q mb3; cd \"\$T\"; node node_modules/vitest/vitest.mjs run --maxWorkers=2"
step step-c-r3c --timeout 30 -- env LEADS=90 REPS=3 bash "$R3/run.sh" chromium 7846 c-r3c write r2mb,mb3
step step-gate-c3 --timeout 40 -- bash "$R3/gate.sh" chromium-phone c3 rel mb3
echo "$(date +%T) chainc3 done" >> "$L"
