#!/usr/bin/env bash
# suites.sh: the whole unit suite (vitest, two workers) on the base tree and on the cure, one guarded run each,
# one after the other; each run's summary and its failing tests, and the failures only one tree has.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded
R=$L/readings/units
for t in base cure; do
  T=$L/trees/$t; [ -d "$T/.git" ] || continue
  echo "$(date '+%F %T') suite $t"
  $G --timeout 30 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default 2>&1" > "$R/suite-$t.txt" 2>&1
  echo "$(date '+%F %T') rc=$?"
  grep -E '^ (FAIL|×)| FAIL ' "$R/suite-$t.txt" | sed 's/ [0-9]*ms$//' | sort -u > "$R/suite-$t-fails.txt"
  grep -E 'Test Files|Tests ' "$R/suite-$t.txt" | tail -2
done
comm -13 "$R/suite-base-fails.txt" "$R/suite-cure-fails.txt" > "$R/suite-cure-only.txt"
comm -23 "$R/suite-base-fails.txt" "$R/suite-cure-fails.txt" > "$R/suite-base-only.txt"
echo "only on the cure: $(wc -l < "$R/suite-cure-only.txt"); only on the base: $(wc -l < "$R/suite-base-only.txt")"
