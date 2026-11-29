#!/usr/bin/env bash
# vitest-pair.sh <out-dir>: the unit files that read the touched names, on round 2's base
# (trees/r2-base) and cure (trees/r2-work) trees, one after the other, --maxWorkers=2, JSON
# reports. Run under the guard: guarded --timeout 30 -- harness/r2/vitest-pair.sh record/r2
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$(cd "$1" && pwd)"
TREES="$HERE/../../trees"
FILES="tests/styles tests/gates tests/components/button tests/components/dock tests/components/ui/toggle-group tests/components/ui/surface tests/components/select tests/components/select.contract.test.ts tests/components/slider.contract.test.ts tests/components/switch.contract.test.ts tests/components/badge.contract.test.ts tests/components/field/forms-seam.test.ts tests/components/sheet/sheet-graded-edge.test.ts tests/components/custom/configurator/Configurator.material.test.ts"
for t in base work; do
    cd "$TREES/r2-$t" || exit 2
    node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$OUT/vitest-$t.json" $FILES > "$OUT/logs/vitest-$t.log" 2>&1
    echo "$t rc=$?"
done
