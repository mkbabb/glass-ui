#!/usr/bin/env bash
# units-alone.sh (round 7 critic): M-6 alone, then M-6 with M-3, on c7-base's copy (980ecba68),
# no stand-in: vue-tsc over tsconfig.src.json and the table suite at each stage.
set -euo pipefail
ITEM=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
T="$ITEM/trees"; L="$ITEM/tools/logs-c7"; R="$ITEM/rows"
D="$T/c7-alone"
[ ! -e "$D" ]
mkdir "$D" && cp -R "$T/c7-base/." "$D/" && [ -d "$D/.git" ]
rm -rf "$D/demo/__am" "$D/dist-demo"
for r in 1-M-6 2-M-3; do
    git -C "$D" apply "$R/$r.patch"
    (cd "$D" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/alone-$r-types.log" 2>&1 && echo "types $r clean" || echo "types $r FAIL"
    set +e
    (cd "$D" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/ui/data-table) > "$L/alone-$r-suite.log" 2>&1
    echo "suite $r rc=$? $(grep -E '^\s+Tests ' "$L/alone-$r-suite.log" | tr -s ' ')"
    set -e
done
