#!/usr/bin/env bash
# units12m.sh <ref> <tag>: MEASURE-12 part M, units, types, v11.3.0's gate tests and the browser files on one tree of
# <ref> (m10/tree10.sh units: a git archive without docs/, no page in demo/__anim), s10/units10.sh's form. Steps, each
# under the guard: the library build (heavy); the dock's vitest files (s12/dockunits.txt, the source seat's list) and
# every file in tests/gates (v11.3.0's dev-warnings and boot-graph among them), --maxWorkers=2; the types on the src and
# test configs (light); the browser files (vitest.browser.config.ts, a browser run): 11.2.2's four
# (dock-host, run-centre, run-press, exit-clock), v11.3.0's shadow-root, and the dock's static-nested style file. The
# tree and its dist are deleted after. Logs: logs/m12m-<tag>-{build,units,types,browser}.log.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
U="$W/.s12m-units"; G=~/.claude/guard/guarded; REF="$1"; TAG="$2"
TESTS="$(grep -v '^#' "$H/s12/dockunits.txt" | tr '\n' ' ') tests/gates"
BR="tests/components/custom/dock/dock-host.browser.test.ts tests/components/custom/dock/run-centre.browser.test.ts tests/components/custom/dock/run-press.browser.test.ts tests/composables/motion/exit-clock.browser.test.ts tests/components/_shared/shadow-root.browser.test.ts tests/styles/dock-static-nested.browser.test.ts"
"$H/m10/tree10.sh" "$REF" "$U" units > "$L/m12m-$TAG-tree.txt" 2>&1 || { echo "tree failed"; exit 2; }
$G --timeout 25 -- sh -c "cd $U && node node_modules/vite/bin/vite.js build --emptyOutDir > $L/m12m-$TAG-build.log 2>&1; echo rc=\$? >> $L/m12m-$TAG-build.log"
[ $? = 75 ] && { echo REFUSED; exit 75; }
$G --timeout 40 -- sh -c "cd $U && node_modules/.bin/vitest run $TESTS --maxWorkers=2 > $L/m12m-$TAG-units.log 2>&1; echo rc=\$? >> $L/m12m-$TAG-units.log"
[ $? = 75 ] && { echo REFUSED; exit 75; }
$G --light --timeout 20 -- sh -c "cd $U && { node_modules/.bin/vue-tsc --noEmit -p tsconfig.src.json; echo src rc=\$?; node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json; echo test rc=\$?; } > $L/m12m-$TAG-types.log 2>&1"
$G --timeout 30 -- sh -c "cd $U && node_modules/.bin/vitest run --config vitest.browser.config.ts $BR --maxWorkers=2 > $L/m12m-$TAG-browser.log 2>&1; echo rc=\$? >> $L/m12m-$TAG-browser.log"
[ $? = 75 ] && { echo REFUSED; exit 75; }
rm -rf "$U"; echo "$(date '+%F %T') units12m: removed $U with its dist ($TAG)" >> "$L/m12-disk.log"
tail -1 "$L/m12m-$TAG-build.log"; grep -E 'Test Files|Tests |rc=' "$L/m12m-$TAG-units.log"; grep -E 'FAIL ' "$L/m12m-$TAG-units.log" | sort -u; grep -E 'rc=|error' "$L/m12m-$TAG-types.log" | head -20; grep -E 'Test Files|Tests |rc=|FAIL ' "$L/m12m-$TAG-browser.log" | head -20
