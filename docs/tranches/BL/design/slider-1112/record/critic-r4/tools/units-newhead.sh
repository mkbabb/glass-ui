#!/usr/bin/env bash
# units-newhead.sh: the build seat's unit set, and the critic's dock and release files, on
# release/11.2.0 as it moved at 03:51 (b3939cbb8), at its head and with the three cuts.
# Checkouts only as git -C <tree> after the path check. Writes record/critic-r4/units-20n-*.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r4; T=$D/trees/crit4-20n
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
for rev in base cure; do
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T not clean"; exit 9; }
  git -C "$T" checkout -q "$rev"
  "$D/tools/units.sh" "$T" "$O/units-20n-$rev" | sed "s|$D/||"
  for n in crit4-dock crit4-release; do
    F=tests/components/ui/slider/$n.test.ts
    cp "$O/tools/$n.test.ts" "$T/$F"
    ( cd "$T" && npx vitest run --maxWorkers=2 "$F" > "$O/units-20n-$rev-${n#crit4-}.txt" 2>&1 ) || true
    rm -f "$T/$F"
    echo "$rev $n: $(grep -E '^ +Tests ' "$O/units-20n-$rev-${n#crit4-}.txt" | sed 's/^ *//')"
  done
done
git -C "$T" checkout -q cure
