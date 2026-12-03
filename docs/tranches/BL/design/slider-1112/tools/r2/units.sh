#!/usr/bin/env bash
# units.sh <tree> <tag>: in a round-2 lane tree (its own git root), reads
#  - the unit set (tools/units.sh) on `base` and on `rows2`;
#  - slider.stream.test.ts 8 times each on `base`, `cure1` and `rows2`;
#  - rows2's touch-intent and coarse-target files on `cure1` (the round-1 cure) and on rows2.
# Writes record/r2/units-<tag>-*. Checkouts run only as git -C <tree>. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
tree=$1 tag=$2
O=$D/record/r2
[ -d "$tree/.git" ] && [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree"; exit 9; }
vt() { ( cd "$tree" && npx vitest run --maxWorkers=2 "$@" ) ; }
stream() { local rev=$1
  : > "$O/units-$tag-stream-$rev.txt"
  for i in 1 2 3 4 5 6 7 8; do
    vt tests/components/slider.stream.test.ts > "$O/tmp-stream.txt" 2>&1 || true
    echo "run $i: $(grep -E '^ +Tests ' "$O/tmp-stream.txt" | sed 's/^ *//')" >> "$O/units-$tag-stream-$rev.txt"
    grep -E "^ +(×|✓) " "$O/tmp-stream.txt" | grep "×" | sed "s/^/    /" >> "$O/units-$tag-stream-$rev.txt" || true
  done
  rm -f "$O/tmp-stream.txt"
  echo "$tag $rev stream: $(grep -c 'passed (6)' "$O/units-$tag-stream-$rev.txt" | tr -d ' ')/8 clean"
}
git -C "$tree" checkout -q base
"$D/tools/units.sh" "$tree" "$O/units-$tag-base" | sed "s|$D/||"
stream base
git -C "$tree" checkout -q cure1
stream cure1
for f in tests/components/ui/slider/touch-intent.test.ts tests/components/a11y/coarse-target.test.ts; do
  git -C "$tree" cat-file -e "rows2:$f" 2>/dev/null || continue
  git -C "$tree" show "rows2:$f" > "$tree/$f"
done
vt tests/components/ui/slider/touch-intent.test.ts tests/components/a11y/coarse-target.test.ts > "$O/units-$tag-r2tests-on-cure1.txt" 2>&1 || true
echo "$tag cure1 with rows2's tests: $(grep -E '^ +Tests ' "$O/units-$tag-r2tests-on-cure1.txt" | sed 's/^ *//')"
git -C "$tree" checkout -q -- tests/components/ui/slider/touch-intent.test.ts tests/components/a11y/coarse-target.test.ts
git -C "$tree" checkout -q rows2
"$D/tools/units.sh" "$tree" "$O/units-$tag-rows2" | sed "s|$D/||"
stream rows2
vt tests/components/ui/slider/touch-intent.test.ts tests/components/a11y/coarse-target.test.ts > "$O/units-$tag-r2tests-on-rows2.txt" 2>&1 || true
echo "$tag rows2 own tests: $(grep -E '^ +Tests ' "$O/units-$tag-r2tests-on-rows2.txt" | sed 's/^ *//')"
if diff -q "$O/units-$tag-base.fail" "$O/units-$tag-rows2.fail" >/dev/null; then echo "$tag: rows2 fails the same set as base"; else echo "$tag: failing sets differ:"; diff "$O/units-$tag-base.fail" "$O/units-$tag-rows2.fail" || true; fi
git -C "$tree" status --short | head -5
