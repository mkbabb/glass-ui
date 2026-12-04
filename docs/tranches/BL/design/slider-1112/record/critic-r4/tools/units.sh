#!/usr/bin/env bash
# units.sh: the round-4 critic's unit readings, one phase per call (cure20 | cure12 | bite).
# Checkouts only as git -C <tree> after the path check. Writes record/critic-r4/units-*.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r4
TI=tests/components/ui/slider/touch-intent.test.ts
HV=tests/components/ui/slider/hover.test.ts
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
on() { check "$1"; [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1 is not clean"; exit 9; }; git -C "$1" checkout -q "$2"; }
tl() { grep -E '^ +Tests ' "$1" | sed 's/^ *//' || echo "(no Tests line)"; }
phase=$1
case "$phase" in
cure20|cure12)
  T=$D/trees/crit4-${phase#cure}; on "$T" cure
  "$D/tools/units.sh" "$T" "$O/units-$phase" | sed "s|$D/||"
  : > "$O/units-$phase-stream.txt"
  for i in 1 2 3 4 5 6 7 8; do ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts > "$O/tmp.txt" 2>&1 ) || true; echo "run $i: $(tl "$O/tmp.txt")" >> "$O/units-$phase-stream.txt"; done
  rm -f "$O/tmp.txt"; echo "$phase stream: $(grep -c 'passed (6)' "$O/units-$phase-stream.txt" | tr -d ' ')/8"
  ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$O/tsc-$phase.txt" 2>&1 ) || true
  echo "$phase tsc src errors: $(grep -c 'error TS' "$O/tsc-$phase.txt" || true)"
  ;;
bite)
  for line in 20 12; do T=$D/trees/crit4-$line
    on "$T" r3
    git -C "$T" show "cure:$TI" > "$T/$TI"; git -C "$T" show "cure:$HV" > "$T/$HV"
    ( cd "$T" && npx vitest run --maxWorkers=2 "$TI" "$HV" > "$O/units-bite-r3-$line.txt" 2>&1 ) || true
    git -C "$T" checkout -q -- "$TI"; rm -f "$T/$HV"
    echo "$line round 3's cure + round 4's cases: $(tl "$O/units-bite-r3-$line.txt")"
    on "$T" base
    git -C "$T" show "cure:$HV" > "$T/$HV"
    ( cd "$T" && npx vitest run --maxWorkers=2 "$HV" > "$O/units-bite-head-$line.txt" 2>&1 ) || true
    rm -f "$T/$HV"
    echo "$line head + hover file: $(tl "$O/units-bite-head-$line.txt")"
    git -C "$T" checkout -q cure
  done ;;
esac
