#!/usr/bin/env bash
# vitest-pair.sh: the build seat's unit-file list (harness/r2/vitest-pair.sh) on this
# critic's base and cure trees, one after the other, --maxWorkers=2, JSON reports.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
OUT=$S/record/critic-r3
FILES="tests/styles tests/gates tests/components/button tests/components/dock tests/components/ui/toggle-group tests/components/ui/surface tests/components/select tests/components/select.contract.test.ts tests/components/slider.contract.test.ts tests/components/switch.contract.test.ts tests/components/badge.contract.test.ts tests/components/field/forms-seam.test.ts tests/components/sheet/sheet-graded-edge.test.ts tests/components/custom/configurator/Configurator.material.test.ts"
for t in base cure; do
    cd "$S/trees/critic-r3-$t" || exit 2
    node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/vitest-$t.json" $FILES > "$OUT/logs/vitest-$t.log" 2>&1
    echo "$t rc=$?"
done
