#!/usr/bin/env bash
# chain2.sh (round 3): after row 06 kept menu.css's reduced list (the engage-ladder gate reads it), the cells that read
# a menu row again on the final cure (r3c), both engines, light and dark, both motions; then the whole unit suite again.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r3b; C=$L/trees/r3c
[ -d "$C/.git" ] || exit 1
cd "$L/tools/r3" || exit 1
run() { local label=$1; shift; echo "$(date '+%F %T') $label queued"; "$@" > "$R/$label.log" 2>&1; local rc=$?; echo "$(date '+%F %T') $label rc=$rc"; [ $rc = 0 ] || { echo "$(date '+%F %T') $label did not finish (rc $rc); the chain stops"; exit $rc; }; }
run chromium-final $G --timeout 10 -- node probe.mjs chromium "$R/chromium-final.json" r3c menurow,c2-fade light,dark reduce,no-preference
run webkit-final $G --exclusive webkit --timeout 10 -- node probe.mjs webkit "$R/webkit-final.json" r3c menurow,c2-fade light,dark reduce,no-preference
echo "$(date '+%F %T') suite r3c (final)"
$G --timeout 30 -- bash -c "cd '$C' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default 2>&1" > "$R/suite-r3c.txt" 2>&1; echo "rc=$?"
grep -E '^ (FAIL|×)| FAIL ' "$R/suite-r3c.txt" | sed 's/ [0-9]*ms$//' | sort -u > "$R/suite-r3c-fails.txt"
grep -E 'Test Files|Tests ' "$R/suite-r3c.txt" | tail -2
comm -13 "$L/readings/units/suite-base-fails.txt" "$R/suite-r3c-fails.txt" > "$R/suite-r3c-only.txt"
comm -23 "$L/readings/units/suite-base-fails.txt" "$R/suite-r3c-fails.txt" > "$R/suite-base-only.txt"
echo "only on the cure: $(wc -l < "$R/suite-r3c-only.txt"); only on the base: $(wc -l < "$R/suite-base-only.txt")"
echo "$(date '+%F %T') tsc src r3c (final)"
$G --light --timeout 15 -- bash -c "cd '$C' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit 2>&1" > "$R/tsc-src-r3c.txt" 2>&1; echo "rc=$?"
echo "$(date '+%F %T') chain2 done"
