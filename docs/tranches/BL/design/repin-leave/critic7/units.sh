#!/usr/bin/env bash
# units.sh (the round-7 critic) <tree>...: harness/r7/units.sh's suites on each tree (two
# workers), the critics' unit cells (critic4's relay-scroll and hidden-focus, critic6's
# sub-edges, copied in and removed after), then the source typecheck. Logs in critic7/logs.
# Takes this seat's lock. Run under the guard.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
L="$(pwd)/.seat"
while ! mkdir "$L" 2>/dev/null; do
  owner=$(cat "$L/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$L"; continue; fi
  sleep 5
done
echo $$ > "$L/pid"
trap 'rm -rf "$L"' EXIT
LOG="$(pwd)/logs"; C4="$(cd ../critic4/tests && pwd)"; C6="$(cd ../critic6/tests && pwd)"
STATUS=0
for tree in "$@"; do
  T="$(cd "$tree" && pwd)" || exit 2; name=$(basename "$T")
  [ -d "$T/tests/components/_shared" ] || { echo "no tree: $T"; exit 2; }
  cp "$C4/relay-scroll.test.ts" "$C4/hidden-focus.test.ts" "$C6/sub-edges.test.ts" "$T/tests/components/_shared/"
  (cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
     tests/components/_shared/relay-scroll.test.ts tests/components/_shared/hidden-focus.test.ts \
     tests/components/_shared/sub-edges.test.ts) > "$LOG/units-$name-cells.log" 2>&1 || STATUS=1
  rm -f "$T/tests/components/_shared/relay-scroll.test.ts" "$T/tests/components/_shared/hidden-focus.test.ts" "$T/tests/components/_shared/sub-edges.test.ts"
  (cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
     tests/components/_shared tests/components/dialog tests/components/sheet \
     tests/components/popover.contract.test.ts tests/components/select \
     tests/components/select.contract.test.ts tests/components/menu \
     tests/components/tooltip.contract.test.ts tests/components/toast.contract.test.ts \
     tests/components/toast.queue.test.ts tests/styles/route-motion.test.ts \
     tests/composables/motion tests/composables/useSpring.test.ts \
     tests/composables/useSpringMount.test.ts tests/components/command ${EXTRA:-}) \
     > "$LOG/units-$name.log" 2>&1 || STATUS=1
  (cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json) \
     > "$LOG/tsc-$name.log" 2>&1 && TSC=pass || { TSC=FAIL; STATUS=1; }
  echo "$name: cells $(grep -E 'Tests ' "$LOG/units-$name-cells.log" | tr -s ' ') | suites $(grep -E 'Test Files|Tests ' "$LOG/units-$name.log" | tr -s ' ' | tr '\n' ' ') | tsc $TSC"
done
exit $STATUS
