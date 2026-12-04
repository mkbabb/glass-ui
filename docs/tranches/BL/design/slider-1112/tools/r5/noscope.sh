#!/usr/bin/env bash
# noscope.sh: a reading, not a cure. Two branches in trees/r5-20, from `rows5`, each with one
# pointer scope taken out and the release still let on to the page: `rows5-noletgo` (onLetGo's
# check) and `rows5-nohold` (useDockHold's owner check). Runs touch-intent.test.ts and the
# dock-hold contract on each, to read which cases guard the scopes; writes
# record/r5/units-1120-no{letgo,hold}.txt; leaves the tree on `rows5`.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees/r5-20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
variant() { # name file old
  local name=$1 file=$2 old=$3
  git -C "$T" checkout -q rows5
  git -C "$T" branch -q -D "rows5-no$name" 2>/dev/null || true
  git -C "$T" checkout -q -b "rows5-no$name" rows5
  python3 - "$T/$file" "$old" <<'EOP2'
import pathlib, sys
p = pathlib.Path(sys.argv[1]); s = p.read_text(); assert s.count(sys.argv[2]) == 1; p.write_text(s.replace(sys.argv[2], ""))
EOP2
  git -C "$T" -c user.name=lane -c user.email=lane@local commit -q -am "reading: round 5 without the $name scope"
  ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/ui/slider/touch-intent.test.ts tests/components/ui/slider/dock-hold-contract.test.ts > "$D/record/r5/units-1120-no$name.txt" 2>&1 ) || true
  git -C "$T" checkout -q rows5
  echo "without the $name scope: $(grep -E '^ +Tests ' "$D/record/r5/units-1120-no$name.txt" | sed 's/^ *//')"
  grep -E '^ +×|AssertionError' "$D/record/r5/units-1120-no$name.txt" | sed 's/ [0-9]*ms$//' || true
}
git -C "$T" branch -q -D rows5-noscope 2>/dev/null || true
variant letgo src/components/slider/Slider.vue '    if (grabbedBy !== null && typeof event.pointerId === "number" && event.pointerId !== grabbedBy) {
        return;
    }
'
variant hold src/components/dock/composables/useDockHold.ts '        if (owner !== null && id !== null && id !== owner) return;
'
