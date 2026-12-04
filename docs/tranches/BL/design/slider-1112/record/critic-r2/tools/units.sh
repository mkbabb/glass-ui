#!/usr/bin/env bash
# Critic r2 units. In each critic tree (its own git root): the slider suites on `cure`;
# slider.stream.test.ts 10 times on `cure`; the lane's new and changed test files on the
# base's src (`bite`); the second-finger probe on `cure`. Checkouts only as git -C <tree>.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r2
for n in 20 12; do
  T=$D/trees/crit2-$n
  [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused $T"; exit 9; }
  vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
  git -C "$T" checkout -q cure
  vt tests/components/ui/slider tests/components/slider.stream.test.ts tests/components/slider.contract.test.ts \
     tests/components/a11y/coarse-target.test.ts tests/components/chip.contract.test.ts \
     tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts \
     tests/components/custom/dock > "$O/units-$n-cure.txt" 2>&1 || true
  echo "$n cure suites: $(grep -E '^ +(Tests|Test Files) ' "$O/units-$n-cure.txt" | tr -s ' ' | tr '\n' ';')"
  : > "$O/units-$n-stream.txt"
  for i in $(seq 1 10); do
    vt tests/components/slider.stream.test.ts > "$O/tmp.txt" 2>&1 || true
    echo "run $i: $(grep -E '^ +Tests ' "$O/tmp.txt" | sed 's/^ *//')" >> "$O/units-$n-stream.txt"
  done
  rm -f "$O/tmp.txt"
  echo "$n stream: $(grep -c 'passed (6)' "$O/units-$n-stream.txt")/10 all six"
  cp "$O/tools/second-finger.test.ts" "$T/tests/components/ui/slider/zz-critic-second-finger.test.ts"
  vt tests/components/ui/slider/zz-critic-second-finger.test.ts > "$O/units-$n-second-finger-cure.txt" 2>&1 || true
  echo "$n second finger on cure: $(grep -E '^ +Tests ' "$O/units-$n-second-finger-cure.txt" | sed 's/^ *//')"
  rm -f "$T/tests/components/ui/slider/zz-critic-second-finger.test.ts"
  # bite: base src with the cure's test files
  git -C "$T" checkout -q -B bite base
  files=$(git -C "$T" diff --name-only base cure -- tests)
  for f in $files; do git -C "$T" show "cure:$f" > "$T/$f" 2>/dev/null || true; done
  vt tests/components/ui/slider/touch-intent.test.ts tests/components/ui/slider/disabled-press.test.ts \
     tests/components/a11y/coarse-target.test.ts tests/components/slider.contract.test.ts \
     tests/components/ui/slider/Slider.loupe.test.ts > "$O/units-$n-bite.txt" 2>&1 || true
  echo "$n bite (cure tests on base src): $(grep -E '^ +Tests ' "$O/units-$n-bite.txt" | sed 's/^ *//')"
  git -C "$T" checkout -q -- .
  git -C "$T" clean -qfd -- tests
  git -C "$T" checkout -q cure
done
