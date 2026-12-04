#!/usr/bin/env bash
# units.sh <phase>: round 6's unit readings, one phase per call, each run under the guard.
#   head   the unit set (tools/units.sh) on the 11.2.0 head (trees/r6-20 `base`, f9115f69a)
#   1120 | 1112 | 1112p
#          the unit set on round 6's tree (r6-20 `rows6`, r2-12 `rows6`, r2-12 `rows6p`);
#          slider.stream 8 times; the critics' files (round 2's second finger, round 4's dock
#          and release, round 5's crit5)
#   own    round 6's slider files, the composables' dom folder and the dock's tests on the
#          three trees
#   red    round 6's touch-intent and dock-rest files on round 5's cures (r6-20 `rows5n`,
#          r2-12 `rows5`) and on both heads (`base`)
# Checkouts only as git -C <tree>, after the path check. Writes record/r6/units-*.
set -euo pipefail
phase=$1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/r6
S=tests/components/ui/slider
TI=$S/touch-intent.test.ts DR=$S/dock-rest.test.ts VT=tests/composables/dom/useDragVelocity.test.ts
C2=$S/zz-critic-second-finger.test.ts C4D=$S/zz-crit4-dock.test.ts C4R=$S/zz-crit4-release.test.ts
C5=$S/zz-crit5.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
on() { check "$1"; [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1 is not clean"; exit 9; }; git -C "$1" checkout -q "$2"; }
vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
tests_line() { grep -E '^ +Tests ' "$1" | sed 's/^ *//' || echo "(no Tests line)"; }
critics_in() {
  cp "$D/record/critic-r2/tools/second-finger.test.ts" "$T/$C2"
  cp "$D/record/critic-r4/tools/crit4-dock.test.ts" "$T/$C4D"
  cp "$D/record/critic-r4/tools/crit4-release.test.ts" "$T/$C4R"
  cp "$D/record/critic-r5/tools/crit5.test.ts" "$T/$C5"
}
critics_out() { rm -f "$T/$C2" "$T/$C4D" "$T/$C4R" "$T/$C5"; }
if [ "$phase" = head ]; then
  T=$D/trees/r6-20; on "$T" base
  "$D/tools/units.sh" "$T" "$O/units-1120-head" | sed "s|$D/||"
  git -C "$T" checkout -q rows6
  exit 0
fi
for pair in "1120:r6-20:rows6" "1112:r2-12:rows6" "1112p:r2-12:rows6p"; do
  tag=${pair%%:*}; rest=${pair#*:}; T=$D/trees/${rest%%:*}; br=${rest#*:}
  [ "$phase" = "$tag" ] || continue
  on "$T" "$br"
  "$D/tools/units.sh" "$T" "$O/units-$tag-$br" | sed "s|$D/||"
  : > "$O/units-$tag-$br-stream.txt"
  for i in 1 2 3 4 5 6 7 8; do
    vt tests/components/slider.stream.test.ts > "$O/tmp-stream.txt" 2>&1 || true
    echo "run $i: $(tests_line "$O/tmp-stream.txt")" >> "$O/units-$tag-$br-stream.txt"
  done
  rm -f "$O/tmp-stream.txt"
  echo "$tag $br stream: $(grep -c 'passed (6)' "$O/units-$tag-$br-stream.txt" | tr -d ' ')/8 with all six"
  critics_in
  vt "$C2" "$C4D" "$C4R" "$C5" > "$O/units-$tag-$br-critics.txt" 2>&1 || true
  critics_out
  echo "$tag $br, the critics' files: $(tests_line "$O/units-$tag-$br-critics.txt")"
  git -C "$T" status --porcelain | grep -q . && { echo "left dirty: $T"; exit 4; }
done
if [ "$phase" = own ]; then
  for pair in "1120:r6-20:rows6" "1112:r2-12:rows6" "1112p:r2-12:rows6p"; do
    IFS=: read -r tag tree br <<< "$pair"; T=$D/trees/$tree
    on "$T" "$br"
    vt "$S" tests/composables/dom tests/components/dock > "$O/units-$tag-$br-own.txt" 2>&1 || true
    echo "$tag $br, the slider folder, tests/composables/dom and tests/components/dock: $(tests_line "$O/units-$tag-$br-own.txt")"
  done
  git -C "$D/trees/r2-12" checkout -q rows6
  exit 0
fi
[ "$phase" = red ] || exit 0
for pair in "1120:r6-20:rows5n" "1120:r6-20:base" "1112:r2-12:rows5" "1112:r2-12:base"; do
  IFS=: read -r tag tree br <<< "$pair"; T=$D/trees/$tree
  on "$T" "$br"
  git -C "$T" show "rows6:$TI" > "$T/$TI"
  git -C "$T" show "rows6:$DR" > "$T/$DR"
  vt "$TI" "$DR" > "$O/units-$tag-$br-r6tests.txt" 2>&1 || true
  git -C "$T" checkout -q -- "$TI" 2>/dev/null || rm -f "$T/$TI"
  git -C "$T" checkout -q -- "$DR" 2>/dev/null || rm -f "$T/$DR"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
  echo "$tag $br with round 6's touch-intent and dock-rest: $(tests_line "$O/units-$tag-$br-r6tests.txt")"
done
git -C "$D/trees/r6-20" checkout -q rows6
git -C "$D/trees/r2-12" checkout -q rows6
