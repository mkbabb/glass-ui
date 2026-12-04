#!/usr/bin/env bash
# units.sh: round 3's unit readings, in the lane trees (round 2's trees, whose heads have
# not moved). For each tree, on `rows3`: the unit set (tools/units.sh), slider.stream 8
# times, and the critic's second-finger file. Then rows3's touch-intent file on `rows2`
# (round 2's cure), where its new cases should fail. On trees/r2-12 also `rows3p` (over
# ports' 11.1.x order). Checkouts only as git -C <tree>. Writes record/r3/units-*.
# Run under the guard, one heavy run at a time.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/r3
TI=tests/components/ui/slider/touch-intent.test.ts
CRIT=tests/components/ui/slider/zz-critic-second-finger.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
vt() { ( cd "$T" && npx vitest run --maxWorkers=2 "$@" ); }
stream() { local tag=$1
  : > "$O/units-$tag-stream.txt"
  for i in 1 2 3 4 5 6 7 8; do
    vt tests/components/slider.stream.test.ts > "$O/tmp-stream.txt" 2>&1 || true
    echo "run $i: $(grep -E '^ +Tests ' "$O/tmp-stream.txt" | sed 's/^ *//')" >> "$O/units-$tag-stream.txt"
  done
  rm -f "$O/tmp-stream.txt"
  echo "$tag stream: $(grep -c 'passed (6)' "$O/units-$tag-stream.txt" | tr -d ' ')/8 with all six"
}
for pair in "1120:r2-20:rows3" "1112:r2-12:rows3" "1112p:r2-12:rows3p"; do
  tag=${pair%%:*}; rest=${pair#*:}; T=$D/trees/${rest%%:*}; br=${rest#*:}
  check "$T"
  git -C "$T" checkout -q "$br"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  "$D/tools/units.sh" "$T" "$O/units-$tag-$br" | sed "s|$D/||"
  stream "$tag-$br"
  cp "$D/record/critic-r2/tools/second-finger.test.ts" "$T/$CRIT"
  vt "$CRIT" > "$O/units-$tag-$br-critic-second-finger.txt" 2>&1 || true
  rm -f "$T/$CRIT"
  echo "$tag $br, the critic's second finger: $(grep -E '^ +Tests ' "$O/units-$tag-$br-critic-second-finger.txt" | sed 's/^ *//')"
  [ "$br" = rows3 ] || continue
  git -C "$T" checkout -q rows2
  git -C "$T" show "rows3:$TI" > "$T/$TI"
  vt "$TI" > "$O/units-$tag-r3tests-on-rows2.txt" 2>&1 || true
  git -C "$T" checkout -q -- "$TI"
  echo "$tag rows2 (round 2's cure) with rows3's touch-intent: $(grep -E '^ +Tests ' "$O/units-$tag-r3tests-on-rows2.txt" | sed 's/^ *//')"
  git -C "$T" checkout -q rows3
done
for tag in 1120 1112; do
  if diff -q "$D/record/r2/units-$tag-base.fail" "$O/units-$tag-rows3.fail" >/dev/null; then echo "$tag: rows3 fails the same set as the head"; else echo "$tag: failing sets differ:"; diff "$D/record/r2/units-$tag-base.fail" "$O/units-$tag-rows3.fail" || true; fi
done
if diff -q "$D/record/r2/units-1112p-ports.fail" "$O/units-1112p-rows3p.fail" >/dev/null; then echo "1112p: rows3p fails the same set as ports' order"; else echo "1112p: failing sets differ:"; diff "$D/record/r2/units-1112p-ports.fail" "$O/units-1112p-rows3p.fail" || true; fi
