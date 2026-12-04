#!/usr/bin/env bash
# crit-units.sh <name>: runs the critic's ${NAME}.test.ts on base and cure of both critic
# trees, one at a time; the file is copied in and removed after each run. Checkouts only
# as git -C <tree> after the path check. Writes record/critic-r4/units-${NAME#crit4-}-*.txt.
set -euo pipefail
NAME=${1:?}
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r4; F=tests/components/ui/slider/${NAME}.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
for line in 20 12; do
  T=$D/trees/crit4-$line; check "$T"
  for rev in base cure; do
    [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T not clean"; exit 9; }
    git -C "$T" checkout -q "$rev"
    cp "$O/tools/${NAME}.test.ts" "$T/$F"
    ( cd "$T" && npx vitest run --maxWorkers=2 "$F" > "$O/units-${NAME#crit4-}-$line-$rev.txt" 2>&1 ) || true
    rm -f "$T/$F"
    echo "$line $rev: $(grep -E '^ +Tests ' "$O/units-${NAME#crit4-}-$line-$rev.txt" | sed 's/^ *//')"
  done
  git -C "$T" checkout -q cure
done
