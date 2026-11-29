#!/usr/bin/env bash
# vitest-pair.sh <out-dir>: the unit files that read the touched names, on the critic's
# base and cure trees, one tree after the other, --maxWorkers=2, JSON reports.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
TREES="$HERE/../../../trees"
FILES="tests/styles tests/gates tests/components/button tests/components/dock tests/components/ui/toggle-group tests/components/ui/surface tests/components/field/forms-seam.test.ts tests/components/sheet/sheet-graded-edge.test.ts tests/components/custom/configurator/Configurator.material.test.ts"
for t in base cure; do
    cd "$TREES/critic-r1b-$t" || exit 2
    node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$1/vitest-$t.json" $FILES > "$1/vitest-$t.log" 2>&1
    echo "$t rc=$?"
done
