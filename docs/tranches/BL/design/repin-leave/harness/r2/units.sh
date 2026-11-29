#!/usr/bin/env bash
# units.sh <tree>...: the overlay, dialog, sheet, popover, select, menu, tooltip and toast
# suites on each tree, two workers. Run under the guard.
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
     tests/components/toast.queue.test.ts tests/styles/route-motion.test.ts) \
     > "$HERE/logs/units-$name.log" 2>&1 || STATUS=1
  echo "$name: $(grep -E 'Test Files|Tests ' "$HERE/logs/units-$name.log" | tr -s ' ' | tr '\n' ' ')"
done
exit $STATUS
