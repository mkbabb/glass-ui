#!/usr/bin/env bash
# units.sh (round 9) <tree> <label>: the rim's, the seam's, the dock's and the overlay's test files and the
# token mirror, vitest at two workers, under guarded --light; the summary to readings/r9/<label>.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T="$1"; OUT="$L/readings/r9/$2.txt"
test -d "$T/.git"
cd "$T"
set +e
~/.claude/guard/guarded --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts \
    tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts > "$OUT.raw" 2>&1
rc=$?
set -e
{ grep -E "Test Files|Tests |FAIL|✗|×" "$OUT.raw" | grep -v ARMED | tail -20; echo "rc=$rc"; } > "$OUT"; rm -f "$OUT.raw"
cat "$OUT"
