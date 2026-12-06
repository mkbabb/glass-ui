#!/usr/bin/env bash
# units.sh (round 4), after the witness chains, one guarded run at a time: the src type-check on the cure
# (crit3-cure); the whole unit suite on the cure (vitest, two workers), its failures against the base archive's
# (readings/units); and the cure's two view-transition test files over the base source (crit3-base), which are then
# taken back with git -C on the base tree.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r4; C=$L/trees/crit3-cure; B=$L/trees/crit3-base
[ -d "$C/.git" ] && [ -d "$B/.git" ] || exit 1
VT="tests/composables/useViewTransition.test.ts tests/composables/useRouteTransition.test.ts"
echo "$(date '+%F %T') tsc src cure"
$G --light --timeout 15 -- bash -c "cd '$C' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1" > "$R/tsc-src-cure.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') the view-transition tests, the route census and the no-resurrection gate on the cure"
$G --light --timeout 10 -- bash -c "cd '$C' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $VT tests/styles/route-motion.test.ts tests/styles/prm-no-resurrection.test.ts 2>&1" > "$R/units-cure-vt.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') the cure's view-transition tests over the base source"
for f in $VT; do cp "$C/$f" "$B/$f"; done
$G --light --timeout 10 -- bash -c "cd '$B' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $VT 2>&1" > "$R/units-base-with-cure-vt-tests.txt" 2>&1; echo "rc=$?"
git -C "$B" checkout -- $VT && git -C "$B" status --short -- tests
echo "$(date '+%F %T') suite cure"
$G --timeout 30 -- bash -c "cd '$C' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default 2>&1" > "$R/suite-cure.txt" 2>&1; echo "rc=$?"
grep -E '^ (FAIL|×)| FAIL ' "$R/suite-cure.txt" | sed 's/ [0-9]*ms$//' | sort -u > "$R/suite-cure-fails.txt"
grep -E 'Test Files|Tests ' "$R/suite-cure.txt" | tail -2
comm -13 "$L/readings/units/suite-base-fails.txt" "$R/suite-cure-fails.txt" > "$R/suite-cure-only.txt"
comm -23 "$L/readings/units/suite-base-fails.txt" "$R/suite-cure-fails.txt" > "$R/suite-base-only.txt"
echo "only on the cure: $(wc -l < "$R/suite-cure-only.txt"); only on the base: $(wc -l < "$R/suite-base-only.txt")"
echo "$(date '+%F %T') units done"
