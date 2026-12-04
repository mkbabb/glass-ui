#!/usr/bin/env bash
# units.sh: round 4's unit readings. The unit set (tools/units.sh) on the 11.2.0 head
# (trees/r4-20 `base`) and on each round-4 tree (r4-20 `rows4`, r2-12 `rows4` and `rows4p`);
# slider.stream 8 times on each round-4 tree; the critic's second-finger file on each; then
# round 4's two new test cases on round 3's cures (r4-20 `rows3x`, r2-12 `rows3`), where they
# should fail, and the hover file on both heads. Checkouts only as git -C <tree>, after the
# path check. Writes record/r4/units-*. Run under the guard, one heavy run at a time, one phase
# per call: head | 1120 | 1112 | 1112p | red.
set -euo pipefail
phase=$1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/r4
TI=tests/components/ui/slider/touch-intent.test.ts
HV=tests/components/ui/slider/hover.test.ts
CRIT=tests/components/ui/slider/zz-critic-second-finger.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
on() { check "$1"; [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1 is not clean"; exit 9; }; git -C "$1" checkout -q "$2"; }
vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
tests_line() { grep -E '^ +Tests ' "$1" | sed 's/^ *//' || echo "(no Tests line)"; }
stream() { local tag=$1
  : > "$O/units-$tag-stream.txt"
  for i in 1 2 3 4 5 6 7 8; do
    vt tests/components/slider.stream.test.ts > "$O/tmp-stream.txt" 2>&1 || true
    echo "run $i: $(tests_line "$O/tmp-stream.txt")" >> "$O/units-$tag-stream.txt"
  done
  rm -f "$O/tmp-stream.txt"
  echo "$tag stream: $(grep -c 'passed (6)' "$O/units-$tag-stream.txt" | tr -d ' ')/8 with all six"
}
if [ "$phase" = head ]; then
  T=$D/trees/r4-20; on "$T" base
  "$D/tools/units.sh" "$T" "$O/units-1120-head" | sed "s|$D/||"
  git -C "$T" checkout -q rows4
  exit 0
fi
for pair in "1120:r4-20:rows4" "1112:r2-12:rows4" "1112p:r2-12:rows4p"; do
  tag=${pair%%:*}; rest=${pair#*:}; T=$D/trees/${rest%%:*}; br=${rest#*:}
  [ "$phase" = "$tag" ] || continue
  on "$T" "$br"
  "$D/tools/units.sh" "$T" "$O/units-$tag-$br" | sed "s|$D/||"
  stream "$tag-$br"
  cp "$D/record/critic-r2/tools/second-finger.test.ts" "$T/$CRIT"
  vt "$CRIT" > "$O/units-$tag-$br-critic-second-finger.txt" 2>&1 || true
  rm -f "$T/$CRIT"
  echo "$tag $br, the critic's second finger: $(tests_line "$O/units-$tag-$br-critic-second-finger.txt")"
done
[ "$phase" = red ] || exit 0
# Round 4's new cases on round 3's cures: the default case and the hover file should fail.
for pair in "1120:r4-20:rows3x:rows4" "1112:r2-12:rows3:rows4"; do
  IFS=: read -r tag tree br new <<< "$pair"; T=$D/trees/$tree
  on "$T" "$br"
  git -C "$T" show "$new:$TI" > "$T/$TI"
  git -C "$T" show "$new:$HV" > "$T/$HV"
  vt "$TI" "$HV" > "$O/units-$tag-r4tests-on-r3cure.txt" 2>&1 || true
  git -C "$T" checkout -q -- "$TI"; rm -f "$T/$HV"
  echo "$tag $br (round 3's cure) with round 4's cases: $(tests_line "$O/units-$tag-r4tests-on-r3cure.txt")"
done
# The hover file on both heads.
for pair in "1120:r4-20:rows4" "1112:r2-12:rows4"; do
  IFS=: read -r tag tree new <<< "$pair"; T=$D/trees/$tree
  on "$T" base
  git -C "$T" show "$new:$HV" > "$T/$HV"
  vt "$HV" > "$O/units-$tag-hover-on-head.txt" 2>&1 || true
  rm -f "$T/$HV"
  echo "$tag head with the hover file: $(tests_line "$O/units-$tag-hover-on-head.txt")"
done
git -C "$D/trees/r4-20" checkout -q rows4
git -C "$D/trees/r2-12" checkout -q rows4
