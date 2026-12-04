#!/usr/bin/env bash
# unit-fade.sh <tree> <label>: the fade's hand-off test file alone, vitest at two workers, under
# guarded --light; the summary to readings/r9/<label>.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T="$1"; OUT="$L/readings/r9/$2.txt"
test -d "$T/.git"
cd "$T"
set +e
~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/custom/dock/dockMorphMeasure.fade.test.ts > "$OUT.raw" 2>&1
rc=$?
set -e
{ grep -E "Test Files|Tests |FAIL|✗|×|AssertionError|Expected|Received|❯ .*test.ts:" "$OUT.raw" | grep -v ARMED | head -40; echo "rc=$rc"; } > "$OUT"; rm -f "$OUT.raw"
cat "$OUT"
