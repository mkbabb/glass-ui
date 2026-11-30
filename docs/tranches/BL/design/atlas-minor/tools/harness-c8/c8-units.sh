#!/usr/bin/env bash
# c8-units.sh <tree> <tag> (round 8 critic): vue-tsc over tsconfig.src.json, then the stack's suites in
# one vitest run with two workers, in one tree. Run under the guard:
#   ~/.claude/guard/guarded --timeout 15 -- c8-units.sh <tree> <tag>
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
D="$I/trees/$1"; L="$I/tools/logs-c8"; TAG="$2"
[ -d "$D/.git" ] || { echo "no tree $D" >&2; exit 2; }
SUITES=(
    tests/components/ui/data-table/DataTable.test.ts
    tests/composables/useSpring.test.ts
    tests/composables/useSpringMount.test.ts
    tests/components/sheet/sheet-detent-clock.test.ts
    tests/components/sheet/sheet-motion.test.ts
    tests/components/dialog/dialog-attrs.test.ts
    tests/components/dialog/dialog-held-close.test.ts
    tests/components/dialog/dialog-spring.test.ts
    tests/components/dialog/ModalOverlay.test.ts
    tests/components/_shared/held-leave.test.ts
    tests/components/sheet/sheet-root.test.ts
    tests/composables/motion/exit-clock.test.ts
)
HAVE=()
for s in "${SUITES[@]}"; do [ -f "$D/$s" ] && HAVE+=("$s"); done
cd "$D" || exit 2
if [ "${SKIP_TYPES:-0}" != 1 ]; then
    node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit > "$L/$TAG-types.log" 2>&1
    echo "types $1 rc=$?"
fi
node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${HAVE[@]}" > "$L/$TAG-units.log" 2>&1
echo "units $1 rc=$? files=${#HAVE[@]} $(grep -E '^\s+(Test Files|Tests) ' "$L/$TAG-units.log" | tr -s ' ' | tr '\n' ' ')"
