#!/usr/bin/env bash
# alone.sh: the three 11.1.x rows LANDING marks ready to land (152, 148, 150), each alone on
# release/11.1.2 at 7d760cd54 (crit6-12's `base`), as its own branch; then the slider, chip,
# coarse-target and styles tests on `base` and on each. Checkouts only as git -C <tree>,
# after the path check. Leaves the tree clean on `cure`. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r6
T=$D/trees/crit6-12
chk() { [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T"; exit 9; }; }
SET="tests/components/ui/slider tests/components/slider.contract.test.ts tests/components/slider.stream.test.ts tests/components/chip.contract.test.ts tests/components/a11y tests/styles"
for r in 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape; do
  b=a${r%%-*}
  chk
  if ! git -C "$T" rev-parse -q --verify "$b" >/dev/null; then
    git -C "$T" checkout -q -b "$b" base
    git -C "$T" apply "$D/patches/$r.1112.patch"
    git -C "$T" add -A && git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$r alone"
  fi
done
for b in base a152 a148 a150; do
  chk; git -C "$T" checkout -q "$b"
  out=$O/alone-crit6-12-$b
  ( cd "$T" && npx vitest run --maxWorkers=2 $SET > "$out.txt" 2>&1 ) || true
  grep -E '^ +(FAIL|×) ' "$out.txt" | sed -E 's/ [0-9]+ms$//' | sort -u > "$out.fail" || true
  echo "$b: $(grep -E '^ +(Test Files|Tests) ' "$out.txt" | sed 's/^ *//' | tr '\n' ' ')"
done
chk; git -C "$T" checkout -q cure
