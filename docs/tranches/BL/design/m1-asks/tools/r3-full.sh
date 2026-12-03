#!/usr/bin/env bash
# r3-full.sh: the full unit suite (vitest, two workers) on the landing stack without the asks
# (branch ports) and with them (branch land), in trees/r3, one after the other; then the
# sorted FAIL lines of each. Run it whole inside one guarded call. It moves only the r3
# tree's own HEAD, through git -C on its checked absolute path.
set -uo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-asks
T=$M/trees/r3
R=$M/readings
test -d "$T/.git" || exit 2
for b in ports land; do
  git -C "$T" checkout -q -f "$b" || exit 3
  echo "== $b: $(date '+%T')"
  (cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 > "$R/r3-full-$b.log" 2>&1)
  grep -E 'Test Files|Tests  ' "$R/r3-full-$b.log"
  grep -E '^ FAIL ' "$R/r3-full-$b.log" | sed 's/ [0-9]*ms$//' | sort -u > "$R/r3-full-$b.fails"
  echo "   $(wc -l < "$R/r3-full-$b.fails") distinct FAIL lines"
done
git -C "$T" checkout -q -f land
echo "== FAIL lines in land and not in ports"
comm -13 "$R/r3-full-ports.fails" "$R/r3-full-land.fails"
echo "== FAIL lines in ports and not in land"
comm -23 "$R/r3-full-ports.fails" "$R/r3-full-land.fails"
echo "== done $(date '+%T')"
