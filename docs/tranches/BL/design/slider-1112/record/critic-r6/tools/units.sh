#!/usr/bin/env bash
# units.sh: the round-6 critic's unit readings, under the guard, one run at a time.
#  1. On each critic tree's `cure`: the slider folder, tests/composables/dom and
#     tests/components/dock, with the earlier critics' files and this critic's crit6.test.ts
#     copied in for the run; then slider.stream.test.ts four times.
#  2. On each tree's `base`: round 6's touch-intent and dock-rest files (from `cure`) and
#     crit6.test.ts.
#  3. On crit6-20's `r5cure` (round 5's three cuts on this head): round 6's two files.
#  (The whole suite is full.sh, a heavy run of its own.)
# Checkouts only as git -C <tree>, after the path check. Leaves each tree clean on `cure`.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r6
S=tests/components/ui/slider
CRIT="$D/record/critic-r2/tools/second-finger.test.ts $D/record/critic-r4/tools/crit4-dock.test.ts $D/record/critic-r4/tools/crit4-release.test.ts $D/record/critic-r5/tools/crit5.test.ts $O/tools/crit6.test.ts"
R6="$S/touch-intent.test.ts $S/dock-rest.test.ts"
chk() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] && [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1"; exit 9; }; }
copyin() { for f in $CRIT; do cp "$f" "$1/$S/zz-$(basename "$f")"; done; }
copyout() { for f in $CRIT; do rm -f "$1/$S/zz-$(basename "$f")"; done; }
sum() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; }
for tree in crit6-20 crit6-12; do
  T=$D/trees/$tree; chk "$T"
  git -C "$T" checkout -q cure; copyin "$T"
  ( cd "$T" && npx vitest run --maxWorkers=2 --reporter=verbose $S tests/composables/dom tests/components/dock > "$O/units-$tree-cure.txt" 2>&1 ) || true
  copyout "$T"; echo "$tree cure: $(sum "$O/units-$tree-cure.txt")"
  : > "$O/units-$tree-stream.txt"
  for i in 1 2 3 4; do ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts 2>&1 | grep -E '^ +Tests ' ) >> "$O/units-$tree-stream.txt" || true; done
  echo "$tree stream: $(grep -c 'passed (6)' "$O/units-$tree-stream.txt" | tr -d ' ')/4 all six"
  chk "$T"; git -C "$T" checkout -q base
  for f in $R6; do git -C "$T" show "cure:$f" > "$T/$f"; done
  cp "$O/tools/crit6.test.ts" "$T/$S/zz-crit6.test.ts"
  ( cd "$T" && npx vitest run --maxWorkers=2 --reporter=verbose $R6 $S/zz-crit6.test.ts > "$O/units-$tree-base-r6.txt" 2>&1 ) || true
  rm -f "$T/$S/zz-crit6.test.ts"; for f in $R6; do rm -f "$T/$f"; done
  echo "$tree base, round 6's files: $(sum "$O/units-$tree-base-r6.txt")"
  chk "$T"; git -C "$T" checkout -q cure
done
T=$D/trees/crit6-20; chk "$T"
if ! git -C "$T" rev-parse -q --verify r5cure >/dev/null; then
  git -C "$T" checkout -q -b r5cure base
  for m in 149-touch-intent 219-no-carriers-disabled-press M-15-touch-target; do git -C "$T" apply "$D/record/r5-patches/$m.1120.patch"; done
  git -C "$T" add -A && git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "round 5's three cuts on this head"
fi
git -C "$T" checkout -q r5cure
for f in $R6; do git -C "$T" show "cure:$f" > "$T/$f"; done
( cd "$T" && npx vitest run --maxWorkers=2 --reporter=verbose $R6 > "$O/units-crit6-20-r5cure-r6.txt" 2>&1 ) || true
git -C "$T" checkout -q -- $R6
echo "crit6-20 r5cure, round 6's files: $(sum "$O/units-crit6-20-r5cure-r6.txt")"
chk "$T"; git -C "$T" checkout -q cure
