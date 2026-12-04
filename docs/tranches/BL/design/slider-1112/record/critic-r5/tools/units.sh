#!/usr/bin/env bash
# units.sh: the critic's round-5 unit readings. On each critic tree's `base` and `cure`:
# this critic's crit5.test.ts, the round-4 critic's dock and release files, and round 5's
# three new files (taken from the cure branch onto the base), all copied in for the run and
# removed after; then slider.stream.test.ts four times on each cure. Run under the guard.
# Checkouts only as git -C <tree>, after the path check. Writes record/critic-r5/units-*.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r5
S=tests/components/ui/slider
NEW="$S/touch-intent.test.ts $S/dock-rest.test.ts tests/composables/dom/useDragVelocity.test.ts"
for tree in crit5-20 crit5-12; do
  T=$D/trees/$tree
  [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused $T"; exit 9; }
  for br in base cure; do
    [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
    git -C "$T" checkout -q "$br"
    cp "$O/tools/crit5.test.ts" "$T/$S/zz-crit5.test.ts"
    cp "$D/record/critic-r4/tools/crit4-dock.test.ts" "$T/$S/zz-crit4-dock.test.ts"
    cp "$D/record/critic-r4/tools/crit4-release.test.ts" "$T/$S/zz-crit4-release.test.ts"
    if [ "$br" = base ]; then for f in $NEW; do git -C "$T" show "cure:$f" > "$T/$f"; done; fi
    ( cd "$T" && npx vitest run --maxWorkers=2 --reporter=verbose $S/zz-crit5.test.ts $S/zz-crit4-dock.test.ts $S/zz-crit4-release.test.ts $NEW > "$O/units-$tree-$br.txt" 2>&1 ) || true
    rm -f "$T/$S/zz-crit5.test.ts" "$T/$S/zz-crit4-dock.test.ts" "$T/$S/zz-crit4-release.test.ts"
    if [ "$br" = base ]; then for f in $NEW; do git -C "$T" checkout -q -- "$f" 2>/dev/null || rm -f "$T/$f"; done; fi
    [ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; git -C "$T" status --porcelain; exit 4; }
    echo "$tree $br: $(grep -E '^ +Tests ' "$O/units-$tree-$br.txt" | sed 's/^ *//')"
  done
  : > "$O/units-$tree-stream.txt"
  for i in 1 2 3 4; do
    ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts 2>&1 | grep -E '^ +Tests ' ) >> "$O/units-$tree-stream.txt" || true
  done
  echo "$tree cure stream: $(grep -c 'passed (6)' "$O/units-$tree-stream.txt" | tr -d ' ')/4 with all six"
done
