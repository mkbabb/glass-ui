#!/usr/bin/env bash
# units.sh <tree>...: harness/r5/units.sh's suites on each tree, two workers, then the
# source typecheck; logs in harness/r6/logs. CELLS=1 first copies the round-4 critic's two
# unit cells (critic4/tests) into the tree's tests/components/_shared/, runs them alone into
# their own log, and removes them. Run under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)" || exit 1
C4="$HERE/../../critic4/tests"
STATUS=0
for tree in "$@"; do
  name=$(basename "$tree")
  [ -d "$tree/tests/components/_shared" ] || { echo "no tree: $tree"; exit 2; }
  if [ -n "${CELLS:-}" ]; then
    cp "$C4/relay-scroll.test.ts" "$C4/hidden-focus.test.ts" "$tree/tests/components/_shared/"
    (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
       tests/components/_shared/relay-scroll.test.ts tests/components/_shared/hidden-focus.test.ts) \
       > "$HERE/logs/units-$name-critic4-cells.log" 2>&1
    rm -f "$tree/tests/components/_shared/relay-scroll.test.ts" "$tree/tests/components/_shared/hidden-focus.test.ts"
    echo "$name critic4 cells: $(grep -E 'Tests ' "$HERE/logs/units-$name-critic4-cells.log" | tr -s ' ')"
  fi
  (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
     tests/components/_shared tests/components/dialog tests/components/sheet \
     tests/components/popover.contract.test.ts tests/components/select \
     tests/components/select.contract.test.ts tests/components/menu \
     tests/components/tooltip.contract.test.ts tests/components/toast.contract.test.ts \
     tests/components/toast.queue.test.ts tests/styles/route-motion.test.ts \
     tests/composables/motion tests/composables/useSpring.test.ts \
     tests/composables/useSpringMount.test.ts ${EXTRA:-}) \
     > "$HERE/logs/units-$name.log" 2>&1 || STATUS=1
  (cd "$tree" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json) \
     > "$HERE/logs/tsc-$name.log" 2>&1 && TSC=pass || { TSC=FAIL; STATUS=1; }
  echo "$name: $(grep -E 'Test Files|Tests ' "$HERE/logs/units-$name.log" | tr -s ' ' | tr '\n' ' ') tsc $TSC"
done
exit $STATUS
