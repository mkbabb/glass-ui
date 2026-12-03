#!/usr/bin/env bash
# units.sh (the round-8 critic) <tree>...: the critics' unit cells (critic4 relay-scroll and
# hidden-focus, critic6 sub-edges, critic7 settle-wait), copied into the tree, run, removed;
# then harness/r7/units.sh's lane suites, two workers. FULL=1 instead runs the whole unit suite
# with a JSON report. Logs in critic8/logs. Run under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)" || exit 1
C="$HERE/.."; CELLS=("$C/critic4/tests/relay-scroll.test.ts" "$C/critic4/tests/hidden-focus.test.ts" "$C/critic6/tests/sub-edges.test.ts" "$C/critic7/tests/settle-wait.test.ts")
STATUS=0
for tree in "$@"; do
  name=$(basename "$tree"); S="$tree/tests/components/_shared"
  [ -d "$S" ] || { echo "no tree: $tree"; exit 2; }
  if [ -n "${FULL:-}" ]; then
    (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default --reporter=json --outputFile.json="$HERE/logs/full-$name.json") > "$HERE/logs/full-$name.log" 2>&1 || STATUS=1
    echo "$name full: $(grep -E 'Test Files|Tests ' "$HERE/logs/full-$name.log" | tr -s ' ' | tr '\n' ' ')"
    continue
  fi
  cp "${CELLS[@]}" "$S/"
  (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/_shared/relay-scroll.test.ts tests/components/_shared/hidden-focus.test.ts tests/components/_shared/sub-edges.test.ts tests/components/_shared/settle-wait.test.ts) > "$HERE/logs/units-$name-cells.log" 2>&1 || STATUS=1
  rm -f "$S/relay-scroll.test.ts" "$S/hidden-focus.test.ts" "$S/sub-edges.test.ts" "$S/settle-wait.test.ts"
  (cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
     tests/components/_shared tests/components/dialog tests/components/sheet \
     tests/components/popover.contract.test.ts tests/components/select \
     tests/components/select.contract.test.ts tests/components/menu \
     tests/components/tooltip.contract.test.ts tests/components/toast.contract.test.ts \
     tests/components/toast.queue.test.ts tests/styles/route-motion.test.ts \
     tests/composables/motion tests/composables/useSpring.test.ts \
     tests/composables/useSpringMount.test.ts) > "$HERE/logs/units-$name.log" 2>&1 || STATUS=1
  echo "$name cells: $(grep -E 'Tests ' "$HERE/logs/units-$name-cells.log" | tr -s ' ') suites: $(grep -E 'Test Files|Tests ' "$HERE/logs/units-$name.log" | tr -s ' ' | tr '\n' ' ')"
done
exit $STATUS
