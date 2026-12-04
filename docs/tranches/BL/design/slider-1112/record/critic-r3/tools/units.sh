#!/usr/bin/env bash
# Critic r3 units, under the guard. In each critic tree (its own git root): the slider,
# chip, coarse-target, style-gate and dock suites on `cure` and on `ready` (152, 148 and
# 150 alone); slider.stream.test.ts 10 times on `cure`; round 2's second-finger probe
# and this round's crit3 probes on `cure`; the cure's test files on the base's src
# (`bite`). Every git call is git -C <tree> after the tree is checked.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r3
SUITES="tests/components/ui/slider tests/components/slider.stream.test.ts tests/components/slider.contract.test.ts tests/components/a11y/coarse-target.test.ts tests/components/chip.contract.test.ts tests/styles/glass-subtlety.test.ts tests/styles/no-overshoot-past-panel.test.ts tests/components/custom/dock tests/components/sheet"
sum() { grep -E '^ +(Tests|Test Files) ' "$1" | sed 's/^ *//' | tr '\n' ';'; }
for n in 20 12; do
  T=$D/trees/crit3-$n
  [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused $T"; exit 9; }
  vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
  git -C "$T" checkout -q cure
  vt $SUITES > "$O/units-$n-cure.txt" 2>&1 || true
  echo "$n cure suites: $(sum "$O/units-$n-cure.txt")"
  : > "$O/units-$n-stream.txt"
  for i in $(seq 1 10); do
    vt tests/components/slider.stream.test.ts > "$O/tmp.txt" 2>&1 || true
    echo "run $i: $(grep -E '^ +Tests ' "$O/tmp.txt" | sed 's/^ *//')" >> "$O/units-$n-stream.txt"
  done
  rm -f "$O/tmp.txt"
  echo "$n stream: $(grep -c 'passed (6)' "$O/units-$n-stream.txt")/10 all six"
  cp "$D/record/critic-r2/tools/second-finger.test.ts" "$T/tests/components/ui/slider/zz-critic2-second-finger.test.ts"
  cp "$O/tools/crit3.test.ts" "$T/tests/components/ui/slider/zz-critic3.test.ts"
  vt tests/components/ui/slider/zz-critic2-second-finger.test.ts tests/components/ui/slider/zz-critic3.test.ts > "$O/units-$n-probes-cure.txt" 2>&1 || true
  echo "$n critic probes on cure: $(sum "$O/units-$n-probes-cure.txt")"
  rm -f "$T/tests/components/ui/slider/zz-critic2-second-finger.test.ts" "$T/tests/components/ui/slider/zz-critic3.test.ts"
  git -C "$T" checkout -q ready
  vt $SUITES > "$O/units-$n-ready.txt" 2>&1 || true
  echo "$n ready (152, 148, 150 alone) suites: $(sum "$O/units-$n-ready.txt")"
  git -C "$T" checkout -q -B bite base
  files=$(git -C "$T" diff --name-only base cure -- tests)
  for f in $files; do git -C "$T" show "cure:$f" > "$T/$f"; done
  vt tests/components/ui/slider/touch-intent.test.ts tests/components/ui/slider/disabled-press.test.ts \
     tests/components/a11y/coarse-target.test.ts tests/components/slider.contract.test.ts \
     tests/components/ui/slider/Slider.loupe.test.ts > "$O/units-$n-bite.txt" 2>&1 || true
  echo "$n bite (cure tests on base src): $(sum "$O/units-$n-bite.txt")"
  git -C "$T" checkout -q -- .
  git -C "$T" clean -qfd -- tests
  git -C "$T" checkout -q cure
  [ -z "$(git -C "$T" status --porcelain)" ] && echo "$n tree clean on cure"
done
