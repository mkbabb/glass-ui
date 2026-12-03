#!/usr/bin/env bash
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees
O=$D/record/critic-r1
for spec in "crit-12 base" "crit-12 cure" "crit-20 portsL" "crit-20 cure"; do
  set -- $spec; tree=$T/$1; br=$2
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || exit 1
  git -C "$tree" checkout -q "$br"
  for i in 1 2 3; do
    ( cd "$tree" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts > "$O/stream-$1-$br-$i.txt" 2>&1 || true )
    echo "$1 $br run $i: $(grep -E '^ +Tests ' "$O/stream-$1-$br-$i.txt")"
  done
done
git -C $T/crit-12 checkout -q cure; git -C $T/crit-20 checkout -q cure
# the bare tree the build seat read, for comparison
for i in 1 2; do ( cd $T/bare12 && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts > "$O/stream-bare12-$i.txt" 2>&1 || true ); echo "bare12 (build seat's) run $i: $(grep -E '^ +Tests ' "$O/stream-bare12-$i.txt")"; done
