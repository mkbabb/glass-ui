#!/usr/bin/env bash
# stack-units.sh (round 7 critic): the stack's suites on c7-phone (the head, the phone's cure,
# dock-frames' patch and the rows, M-4 as its over-phone cut) and on c7-pbase (the same without
# the rows), and vue-tsc on c7-phone. One guarded call:
#   ~/.claude/guard/guarded --timeout 20 -- ./stack-units.sh
set -uo pipefail
ITEM=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
T="$ITEM/trees"; L="$ITEM/tools/logs-c7"
for t in c7-phone c7-pbase; do
    [ -d "$T/$t/.git" ] || { echo "no $t" >&2; exit 2; }
    (cd "$T/$t" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/ui/data-table tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts) > "$L/stack-$t.log" 2>&1
    echo "$t rc=$? $(grep -E '^\s+(Test Files|Tests) ' "$L/stack-$t.log" | tr -s ' ' | tr '\n' ';')"
done
(cd "$T/c7-phone" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/types-phone.log" 2>&1 && echo "types c7-phone clean" || echo "types c7-phone FAIL"
rm -f /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/logs-c7/ch-step
