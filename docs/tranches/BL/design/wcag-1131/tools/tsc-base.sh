#!/usr/bin/env bash
# tsc-base.sh: the test typecheck on v11.3.0 in this tree, then back to the cure.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
state
(cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$L/unit.base.tsc-test.txt" 2>&1; echo "tsc test rc=$?" >> "$L/unit.base.tsc-test.txt") || true
state "$D/cure.patch"
