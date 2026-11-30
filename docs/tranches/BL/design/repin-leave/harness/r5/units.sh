#!/usr/bin/env bash
# units.sh <tree>...: the overlay, dialog, sheet, popover, select, menu, tooltip, toast,
# route-motion and motion suites on each tree, two workers, then the source typecheck.
# EXTRA="<paths>" adds suites (the release head's command suite). Run under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
STATUS=0
for tree in "$@"; do
  name=$(basename "$tree")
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
