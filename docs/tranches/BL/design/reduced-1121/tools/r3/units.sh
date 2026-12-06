#!/usr/bin/env bash
# units.sh (round 3), after the witness chain, one guarded run at a time: the src and test type-checks on the cure (r3c);
# the whole unit suite on the cure (vitest, two workers), its failures against the base archive's (readings/units);
# and the cure's view-transition test over the base source (r3b), whose test file is then taken back.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r3b; C=$L/trees/r3c; B=$L/trees/r3b
[ -d "$C/.git" ] && [ -d "$B/.git" ] || exit 1
VTT=tests/composables/useViewTransition.test.ts
echo "$(date '+%F %T') tsc src r3c"
$G --light --timeout 15 -- bash -c "cd '$C' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1" > "$R/tsc-src-r3c.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') tsc tests r3c"
$G --light --timeout 15 -- bash -c "cd '$C' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1" > "$R/tsc-test-r3c.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') tsc tests r3b"
$G --light --timeout 15 -- bash -c "cd '$B' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1" > "$R/tsc-test-r3b.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') suite r3c"
$G --timeout 30 -- bash -c "cd '$C' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default 2>&1" > "$R/suite-r3c.txt" 2>&1; echo "rc=$?"
grep -E '^ (FAIL|×)| FAIL ' "$R/suite-r3c.txt" | sed 's/ [0-9]*ms$//' | sort -u > "$R/suite-r3c-fails.txt"
grep -E 'Test Files|Tests ' "$R/suite-r3c.txt" | tail -2
comm -13 "$L/readings/units/suite-base-fails.txt" "$R/suite-r3c-fails.txt" > "$R/suite-r3c-only.txt"
comm -23 "$L/readings/units/suite-base-fails.txt" "$R/suite-r3c-fails.txt" > "$R/suite-base-only.txt"
echo "only on the cure: $(wc -l < "$R/suite-r3c-only.txt"); only on the base: $(wc -l < "$R/suite-base-only.txt")"
echo "$(date '+%F %T') the cure's view-transition test over the base source"
cp "$C/$VTT" "$B/$VTT"
$G --light --timeout 10 -- bash -c "cd '$B' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $VTT 2>&1" > "$R/units-base-with-cure-vt-test.txt" 2>&1; echo "rc=$?"
git -C "$B" checkout -- "$VTT" && git -C "$B" status --short -- tests
echo "$(date '+%F %T') the view-transition test and the route census on the cure"
$G --light --timeout 10 -- bash -c "cd '$C' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $VTT tests/styles/route-motion.test.ts tests/styles/prm-no-resurrection.test.ts 2>&1" > "$R/units-cure-vt.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') units done"
