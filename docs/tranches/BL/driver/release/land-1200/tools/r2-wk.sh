#!/bin/bash
# r2-wk.sh: round 2's WebKit steps in one hold of the lock: the edge under more contrast, from source and built, the rail's folds if they were not read, then corners' `twelve`.
source "$(dirname "$0")/env.sh"; set +e; cd "$T"
GLASS_BROWSER=webkit timeout 120 npx vitest run --config vitest.browser.config.ts --maxWorkers=1 tests/styles/contrast-edge.browser.test.ts > "$L/readings/r2/contrast-test-webkit.log" 2>&1; echo "contrast test exit $?"
cd "$L"; timeout 60 node tools/contrast.mjs webkit > readings/r2/contrast-webkit.log 2>&1; echo "contrast built exit $?"
cd "$L/w/scroll"; [ -s readings/r2-fold-webkit.json ] || { timeout -k 10 700 node tools/witness.mjs --engine webkit --dist trees/dist-head --cells rail,fold --label r2-fold > readings/r2-fold-webkit-b.log 2>&1; echo "fold exit $?"; }
cd "$L/w/corners"; for s in light dark; do timeout -k 10 760 node tools/witness.mjs --engine webkit --dist trees/dist-head --cells twelve --schemes $s --label r2-twelve-$s > "$L/readings/r2/twelve-$s.log" 2>&1; echo "twelve $s exit $?"; done
