#!/usr/bin/env bash
# units.sh (round 7 critic): one guarded call.
#   ~/.claude/guard/guarded --timeout 60 -- ./units.sh
# 1. vue-tsc over tsconfig.src.json on c7-cure (980ecba68 with the rows).
# 2. The whole vitest suite (two workers) on c7-base and c7-cure.
# 3. Round 7's new unit tests (the hold, the frame clock) on round 6's source (c7-r6) and on
#    the head (c7-base): copies of the cure's test files into scratch copies of those trees.
set -uo pipefail
ITEM=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
T="$ITEM/trees"; L="$ITEM/tools/logs-c7"
[ -d "$T/c7-cure/.git" ] && [ -d "$T/c7-base/.git" ] && [ -d "$T/c7-r6/.git" ] || { echo "trees missing" >&2; exit 2; }
types() { (cd "$1" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/types-$2.log" 2>&1; echo "types $2 rc=$?"; }
suites() {
    local d="$1" tag="$2"; shift 2
    (cd "$d" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@") > "$L/units-$tag.log" 2>&1
    local rc=$?
    echo "suites $tag rc=$rc $(grep -E '^\s+(Test Files|Tests) ' "$L/units-$tag.log" | tr -s ' ' | tr '\n' ';')"
}
types "$T/c7-cure" cure
suites "$T/c7-cure" cure-all
suites "$T/c7-base" base-all
for tree in c7-r6 c7-base; do
    S="$T/$tree-tests"
    if [ -e "$S" ]; then rm -rf "$S"; fi
    mkdir "$S" && cp -R "$T/$tree/." "$S/" && [ -d "$S/.git" ] || exit 2
    for f in tests/components/dialog/dialog-spring.test.ts tests/composables/useSpringMount.test.ts tests/composables/useSpring.test.ts tests/components/sheet/sheet-detent-clock.test.ts tests/components/ui/data-table/DataTable.test.ts tests/components/dialog/dialog-held-close.test.ts; do
        mkdir -p "$S/$(dirname "$f")" && cp "$T/c7-cure/$f" "$S/$f"
    done
    suites "$S" "cure-tests-on-$tree" tests/components/dialog/dialog-spring.test.ts tests/composables/useSpringMount.test.ts tests/composables/useSpring.test.ts tests/components/sheet/sheet-detent-clock.test.ts tests/components/ui/data-table/DataTable.test.ts tests/components/dialog/dialog-held-close.test.ts
    grep -E "✗|×|FAIL" "$L/units-cure-tests-on-$tree.log" | head -40
done
