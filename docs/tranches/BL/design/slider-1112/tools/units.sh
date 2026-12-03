#!/usr/bin/env bash
# units.sh <tree> <out-prefix>: the unit files that read the slider, the chip, the sheet
# and the style gates, run once in <tree>; writes <out-prefix>.txt (raw) and
# <out-prefix>.fail (the failing tests, sorted). Run under guarded --light.
set -euo pipefail
tree=$1 out=$2
cd "$tree"
npx vitest run --maxWorkers=2 tests/styles tests/gates tests/components/slider.range-end-ring.test.ts \
    tests/components/slider.stream.test.ts tests/components/slider.contract.test.ts \
    tests/components/easing.contract.test.ts tests/components/a11y tests/components/sheet \
    tests/components/ui/slider tests/components/labeled-field.contract.test.ts \
    tests/components/chip.contract.test.ts tests/components/custom/dock > "$out.txt" 2>&1 || true
grep "^ FAIL " "$out.txt" | sort -u > "$out.fail" || true
echo "$tree: $(wc -l < "$out.fail") failing; $(grep -E '^ +Tests ' "$out.txt")"
