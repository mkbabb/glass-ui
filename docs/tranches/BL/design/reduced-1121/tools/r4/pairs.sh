#!/usr/bin/env bash
# pairs.sh (round 4): every two rows that share a file, found from the patches, applied in both orders in a
# scratch index over the base tree crit3-base (no work tree is written).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121; B=$L/trees/crit3-base; IDX=$L/trees/.idx.pairs
[ -d "$B/.git" ] || exit 1
files() { grep '^diff --git' "$1" | sed 's#.* b/##' | sort; }
rows=("$L"/rows/*.patch)
for ((i = 0; i < ${#rows[@]}; i++)); do for ((j = i + 1; j < ${#rows[@]}; j++)); do
  a=${rows[i]}; b=${rows[j]}; shared=$(comm -12 <(files "$a") <(files "$b") | tr '\n' ' ')
  [ -n "$shared" ] || continue
  for order in "$a $b" "$b $a"; do
    rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD; ok=applies
    for p in $order; do GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$p" 2>/dev/null || { ok="fails at $(basename "$p")"; break; }; done
    set -- $order; echo "$(basename "$1" .patch) then $(basename "$2" .patch) ($shared): $ok"
  done
done; done
rm -f "$IDX"
