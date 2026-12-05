#!/usr/bin/env bash
# suite.sh <tree> <stem> [tsc]: the dock's unit suite (tests/components/custom/dock, two
# workers) in <tree> to readings/<stem>.dock.txt, and with "tsc" the src type check
# (tsconfig.src.json) to readings/<stem>.tsc-src.txt. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
T="$L/trees/$1"; S="$2"
cd "$T" || exit 2
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/dock > "$L/readings/$S.dock.txt" 2>&1
echo "rc=$?" >> "$L/readings/$S.dock.txt"
grep -E "Test Files|Tests |^rc=" "$L/readings/$S.dock.txt"
if [ "${3:-}" = tsc ]; then
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$L/readings/$S.tsc-src.txt" 2>&1
  echo "rc=$?" >> "$L/readings/$S.tsc-src.txt"; echo "tsc-src: $(tail -1 $L/readings/$S.tsc-src.txt), $(grep -c 'error TS' $L/readings/$S.tsc-src.txt) errors"
fi
