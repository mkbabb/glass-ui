#!/usr/bin/env bash
# units.sh <phase>: round 5's unit readings, one phase per call, each run under the guard.
#   head   the unit set (tools/units.sh) on the 11.2.0 head (trees/r5-20 `base`, b3939cbb8)
#   1120 | 1112 | 1112p
#          the unit set on round 5's tree (r5-20 `rows5`, r2-12 `rows5`, r2-12 `rows5p`);
#          slider.stream 8 times; the round-2 critic's second-finger file and the round-4
#          critic's dock and release files
#   own    round 5's three test files alone on round 5's three trees (touch-intent,
#          dock-rest and the velocity window's), with the composables' dom folder
#   red    round 5's new cases and the round-4 critic's two files on round 4's cures
#          (r5-20 `rows4n`, r2-12 `rows4`) and on both heads (`base`)
# Checkouts only as git -C <tree>, after the path check. Writes record/r5/units-*.
set -euo pipefail
phase=$1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/r5
S=tests/components/ui/slider
TI=$S/touch-intent.test.ts DR=$S/dock-rest.test.ts VT=tests/composables/dom/useDragVelocity.test.ts
C2=$S/zz-critic-second-finger.test.ts C4D=$S/zz-crit4-dock.test.ts C4R=$S/zz-crit4-release.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
on() { check "$1"; [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1 is not clean"; exit 9; }; git -C "$1" checkout -q "$2"; }
vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
tests_line() { grep -E '^ +Tests ' "$1" | sed 's/^ *//' || echo "(no Tests line)"; }
critics_in() {
  cp "$D/record/critic-r2/tools/second-finger.test.ts" "$T/$C2"
  cp "$D/record/critic-r4/tools/crit4-dock.test.ts" "$T/$C4D"
  cp "$D/record/critic-r4/tools/crit4-release.test.ts" "$T/$C4R"
}
critics_out() { rm -f "$T/$C2" "$T/$C4D" "$T/$C4R"; }
if [ "$phase" = head ]; then
  T=$D/trees/r5-20; on "$T" base
  "$D/tools/units.sh" "$T" "$O/units-1120-head" | sed "s|$D/||"
  git -C "$T" checkout -q rows5
  exit 0
fi
for pair in "1120:r5-20:rows5" "1112:r2-12:rows5" "1112p:r2-12:rows5p"; do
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
  vt "$C2" "$C4D" "$C4R" > "$O/units-$tag-$br-critics.txt" 2>&1 || true
  critics_out
  echo "$tag $br, the critics' files: $(tests_line "$O/units-$tag-$br-critics.txt")"
  git -C "$T" status --porcelain | grep -q . && { echo "left dirty: $T"; exit 4; }
done
if [ "$phase" = own ]; then
  for pair in "1120:r5-20:rows5" "1112:r2-12:rows5" "1112p:r2-12:rows5p"; do
    IFS=: read -r tag tree br <<< "$pair"; T=$D/trees/$tree
    on "$T" "$br"
    vt "$TI" "$DR" tests/composables/dom > "$O/units-$tag-$br-own.txt" 2>&1 || true
    echo "$tag $br, round 5's three files and tests/composables/dom: $(tests_line "$O/units-$tag-$br-own.txt")"
  done
  git -C "$D/trees/r2-12" checkout -q rows5
  exit 0
fi
[ "$phase" = red ] || exit 0
for pair in "1120:r5-20:rows4n" "1120:r5-20:base" "1112:r2-12:rows4" "1112:r2-12:base"; do
  IFS=: read -r tag tree br <<< "$pair"; T=$D/trees/$tree
  new=rows5
  on "$T" "$br"
  git -C "$T" show "$new:$TI" > "$T/$TI"
  git -C "$T" show "$new:$DR" > "$T/$DR"
  git -C "$T" show "$new:$VT" > "$T/$VT"
  critics_in
  vt "$TI" "$DR" "$VT" "$C4D" "$C4R" > "$O/units-$tag-$br-r5tests.txt" 2>&1 || true
  critics_out
  git -C "$T" checkout -q -- "$TI" 2>/dev/null || rm -f "$T/$TI"
  rm -f "$T/$DR" "$T/$VT"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "left dirty: $T"; exit 4; }
  echo "$tag $br with round 5's cases and the round-4 critic's files: $(tests_line "$O/units-$tag-$br-r5tests.txt")"
done
git -C "$D/trees/r5-20" checkout -q rows5
git -C "$D/trees/r2-12" checkout -q rows5
