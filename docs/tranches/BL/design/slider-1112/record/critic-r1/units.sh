#!/usr/bin/env bash
# Red branches: each head's src with the lane's new and changed test files; then the
# slider, chip, style and dock suites on each cure. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees
O=$D/record/critic-r1
NEW="tests/components/ui/slider/touch-intent.test.ts tests/components/ui/slider/disabled-press.test.ts"
for t in crit-12 crit-20; do
  tree=$T/$t
  [ -d "$tree" ] && [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "bad tree $tree"; exit 1; }
  basebr=base; [ $t = crit-20 ] && basebr=portsL
  git -C "$tree" checkout -q "$basebr"
  git -C "$tree" checkout -q -B red "$basebr"
  git -C "$tree" checkout cure -- $NEW
  ( cd "$tree" && npx vitest run --maxWorkers=2 $NEW > "$O/units-red-$t.txt" 2>&1 || true )
  echo "$t red: $(grep -E '^ +Tests ' "$O/units-red-$t.txt")"
  git -C "$tree" stash -q -u 2>/dev/null || true
  git -C "$tree" checkout -q cure
  git -C "$tree" stash drop -q 2>/dev/null || true
  ( cd "$tree" && npx vitest run --maxWorkers=2 tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.stream.test.ts tests/components/a11y/coarse-target.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/components/chip.contract.test.ts tests/components/sheet tests/components/custom/dock > "$O/units-cure-$t.txt" 2>&1 || true )
  echo "$t cure: $(grep -E '^ +Tests ' "$O/units-cure-$t.txt")"
  grep "^ FAIL\| ✗\|×" "$O/units-cure-$t.txt" | sort -u | head -20 || true
done
