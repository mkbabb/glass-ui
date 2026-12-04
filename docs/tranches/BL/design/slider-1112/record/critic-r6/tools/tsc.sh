#!/usr/bin/env bash
# tsc.sh: vue-tsc over src (the repo's tsconfig.json) on each critic tree's `cure`, one after
# the other. Checks the tree is its own clean root on `cure`; changes no branch. Run under
# the guard, --light.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r6
for tree in crit6-20 crit6-12; do
  T=$D/trees/$tree
  [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && [ -z "$(git -C "$T" status --porcelain)" ] && [ "$(git -C "$T" rev-parse --abbrev-ref HEAD)" = cure ] || { echo "refused: $T"; exit 9; }
  ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$O/tsc-$tree-cure.txt" 2>&1 ) || true
  echo "$tree cure: $(grep -c 'error TS' "$O/tsc-$tree-cure.txt" | tr -d ' ') errors"
done
