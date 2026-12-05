#!/usr/bin/env bash
# chain2.sh: round 2's runs, one guarded run at a time: the witness page built into trees b, c
# and g; the unit reads (units2.sh) and the test typecheck; Chromium (the mark set on b and c,
# the declared-pager modes on g, the type set on b and c); then Playwright WebKit under the
# machine's one WebKit lock, one run per tree. A refused or stopped run is logged and the chain
# goes on; nothing is retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
G=/Users/mkbabb/.claude/guard/guarded
LOG=$L/readings/chain2.log
cd "$L" || exit 2
export PREFIX=r2-
step() { echo "$(date '+%H:%M:%S') start $*" >> "$LOG"; "$@" >> "$LOG" 2>&1; echo "$(date '+%H:%M:%S') rc=$? $*" >> "$LOG"; }
for t in b c g; do step $G --timeout 10 -- $L/tools/slim/build.sh $t; done
step $G --timeout 20 -- $L/tools/units2.sh
step $G --light --timeout 10 -- bash -c "cd $L/trees/c && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > $L/readings/r2-tsc-test-cure.txt 2>&1; echo rc=\$? >> $L/readings/r2-tsc-test-cure.txt"
step $G --timeout 30 -- $L/tools/engine.sh chromium b,c mark
step $G --timeout 10 -- $L/tools/engine.sh chromium g pagerseat,pagerlink
step $G --timeout 10 -- $L/tools/engine.sh chromium b,c type
step $G --exclusive webkit --timeout 30 -- $L/tools/engine.sh webkit c mark
step $G --exclusive webkit --timeout 30 -- $L/tools/engine.sh webkit b mark
step $G --exclusive webkit --timeout 10 -- $L/tools/engine.sh webkit g pagerseat,pagerlink
step $G --exclusive webkit --timeout 10 -- $L/tools/engine.sh webkit b,c type
echo "$(date '+%H:%M:%S') chain done" >> "$LOG"
