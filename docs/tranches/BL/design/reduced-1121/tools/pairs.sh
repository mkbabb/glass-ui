#!/usr/bin/env bash
# pairs.sh: each two rows that share a file, applied in both orders in a scratch index over the base tree.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121; B=$L/trees/base; IDX=$L/trees/.idx.pairs
[ -d "$B/.git" ] || exit 1
for pair in "03-fadeless 06-controls" "07-vt-reduced 08-vt-clock" "09-gm12-fading 12-plate-ring"; do
  set -- $pair
  for order in "$1 $2" "$2 $1"; do
    rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD; ok=applies
    for p in $order; do GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$L/rows/$p.patch" 2>/dev/null || { ok="fails at $p"; break; }; done
    echo "$order: $ok"
  done
done
rm -f "$IDX"
