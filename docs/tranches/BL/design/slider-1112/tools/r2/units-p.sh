#!/usr/bin/env bash
# units-p.sh: the unit set (tools/units.sh) in trees/r2-12 on `ports12` (release/11.1.2 with
# ports' 11.1.x order) and on `rows2p` (that and this lane's five 11.1.x rows, with the
# over-ports cuts of 152 and 150), and slider.stream.test.ts 8 times on rows2p. Writes
# record/r2/units-1112p-*. Checkouts run only as git -C <tree>. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees/r2-12
O=$D/record/r2
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
[ -z "$(git -C "$T" status --short)" ] || { echo "refused: $T is dirty"; exit 9; }
trap 'git -C "$T" checkout -q rows2' EXIT
git -C "$T" checkout -q ports12
"$D/tools/units.sh" "$T" "$O/units-1112p-ports" | sed "s|$D/||"
git -C "$T" checkout -q rows2p
"$D/tools/units.sh" "$T" "$O/units-1112p-rows2p" | sed "s|$D/||"
: > "$O/units-1112p-stream-rows2p.txt"
for i in 1 2 3 4 5 6 7 8; do
  ( cd "$T" && npx vitest run --maxWorkers=2 tests/components/slider.stream.test.ts ) > "$O/tmp-stream.txt" 2>&1 || true
  echo "run $i: $(grep -E '^ +Tests ' "$O/tmp-stream.txt" | sed 's/^ *//')" >> "$O/units-1112p-stream-rows2p.txt"
  grep -E "^ +× " "$O/tmp-stream.txt" | sed "s/^/    /" >> "$O/units-1112p-stream-rows2p.txt" || true
done
rm -f "$O/tmp-stream.txt"
echo "1112p rows2p stream: $(grep -c 'passed (6)' "$O/units-1112p-stream-rows2p.txt" | tr -d ' ')/8 with all 6 passing"
if diff -q "$O/units-1112p-ports.fail" "$O/units-1112p-rows2p.fail" >/dev/null; then echo "1112p: rows2p fails the same set as ports12"; else echo "1112p: failing sets differ:"; diff "$O/units-1112p-ports.fail" "$O/units-1112p-rows2p.fail" || true; fi
