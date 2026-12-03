#!/usr/bin/env bash
# munits.sh: the slider, chip, style, sheet and dock suites on c-8c2edbd54 (release/11.2.0 as it stood at 13:14,
# local, with this lane's six). Tree put back on base.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r1
tree=$D/trees/crit-20
[ -d "$tree" ] && [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "bad tree"; exit 1; }
git -C "$tree" checkout -q -f c-8c2edbd54
( cd "$tree" && npx vitest run --maxWorkers=2 tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.stream.test.ts tests/components/slider.range-end-ring.test.ts tests/components/a11y/coarse-target.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/components/chip.contract.test.ts tests/components/sheet tests/components/custom/dock tests/components/_shared > "$O/units-c-8c2edbd54.txt" 2>&1 || true )
echo "c-8c2edbd54: $(grep -E '^ +Tests ' "$O/units-c-8c2edbd54.txt")"
grep "^ FAIL\| ✗\|×" "$O/units-c-8c2edbd54.txt" | sort -u | head -20 || true
git -C "$tree" checkout -q -f base
