#!/usr/bin/env bash
# units6.sh <tree>...: the builder's harness/r6/units.sh suites on each tree, two workers,
# logs in critic6/logs. CELLS=1 first copies the critics' unit cells (critic4's relay-scroll
# and hidden-focus, critic6's sub-edges) into the tree's tests/components/_shared/, runs them
# alone, and removes them. Run under the guard, through seat.sh.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)" || exit 1
C4="$HERE/../critic4/tests"; C6="$HERE/tests"
STATUS=0
for tree in "$@"; do
  name=$(basename "$tree")
  [ -d "$tree/tests/components/_shared" ] || { echo "no tree: $tree"; exit 2; }
  if [ -n "${CELLS:-}" ]; then
    cp "$C4/relay-scroll.test.ts" "$C4/hidden-focus.test.ts" "$C6/sub-edges.test.ts" "$tree/tests/components/_shared/"
    (cd "$tree" && C6_OUT="$HERE/logs/units-sub-edges-$name.jsonl" node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
       tests/components/_shared/relay-scroll.test.ts tests/components/_shared/hidden-focus.test.ts tests/components/_shared/sub-edges.test.ts) \
       > "$HERE/logs/units-cells-$name.log" 2>&1
    rm -f "$tree/tests/components/_shared/relay-scroll.test.ts" "$tree/tests/components/_shared/hidden-focus.test.ts" "$tree/tests/components/_shared/sub-edges.test.ts"
    echo "$name cells: $(grep -E 'Tests ' "$HERE/logs/units-cells-$name.log" | tr -s ' ')"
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
  echo "$name: $(grep -E 'Test Files|Tests ' "$HERE/logs/units-$name.log" | tr -s ' ' | tr '\n' ' ')"
done
exit $STATUS
