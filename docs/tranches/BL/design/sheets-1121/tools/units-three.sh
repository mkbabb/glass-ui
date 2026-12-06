#!/usr/bin/env bash
# units-three.sh: the sheet and dialog unit folders on the branch `three`; ends on rel.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
trap 't "$T" checkout -q -f rel' EXIT
t "$T" checkout -q three
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/sheet tests/components/dialog 2>&1 | grep -E "×|Test Files|Tests " | sort -u | tail -8 ) || true
