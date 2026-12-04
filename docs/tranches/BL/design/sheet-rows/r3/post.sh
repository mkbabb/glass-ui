#!/usr/bin/env bash
# post.sh: after the browser steps, on trees/sr3, each under its own guarded call once this
# seat's lock is held: the library's bytes at rel and mb3 (bytes.sh), the typecheck (src, then
# the test project) at rel and mb3, and the whole unit suite on two workers at mb3.
# Logs: r3/readings/bytes.log, tsc-rel.log, tsc-mb3.log, unit-mb3.log; one line each in chain.log.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
R3="$SR/r3"; G="$HOME/.claude/guard/guarded"; L="$R3/readings/chain.log"; T="$SR/trees/sr3"
step() {
    local name="$1"; shift
    bash "$R3/seat.sh" "$G" "$@" > "$R3/readings/$name.log" 2>&1
    echo "$(date +%T) post $name exit $?: $(grep -E 'REFUSED|refused|killed|timeout|Test Files|Tests |exit' "$R3/readings/$name.log" | head -4 | tr -s ' ' | tr '\n' ';')" >> "$L"
}
step bytes --timeout 30 -- bash "$R3/bytes.sh" rel mb3
for b in rel mb3; do
    step "tsc-$b" --light --timeout 15 -- bash -c "source '$R3/lib.sh'; t \"\$T\" checkout -q $b; cd \"\$T\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit; echo \"src exit \$?\"; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo \"test exit \$?\"; t \"\$T\" checkout -q mb3"
done
step unit-mb3 --timeout 40 -- bash -c "source '$R3/lib.sh'; t \"\$T\" checkout -q mb3; cd \"\$T\"; node node_modules/vitest/vitest.mjs run --maxWorkers=2"
echo "$(date +%T) post done" >> "$L"
