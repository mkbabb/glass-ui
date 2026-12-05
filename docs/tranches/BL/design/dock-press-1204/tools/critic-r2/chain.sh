#!/usr/bin/env bash
# chain.sh: the critic's round-2 runs, one guarded call at a time: WebKit first (its lock is
# contended), then Chromium, then the dock suite and src type check over rc.5's stack.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
C=$L/tools/critic-r2
G=/Users/mkbabb/.claude/guard/guarded
q() { grep -v "zone leak"; }
echo "== webkit $(date +%H:%M:%S)"
$G --exclusive webkit --timeout 30 -- bash -c "bash $C/engine.sh webkit k2b20,k2c20 c2; bash $C/engine.sh webkit k2b12,k2c12 c2mini" 2>&1 | q | tail -4
echo "== chromium $(date +%H:%M:%S)"
$G --timeout 30 -- bash -c "bash $C/engine.sh chromium k2b20,k2c20 c2; bash $C/engine.sh chromium k2b12,k2c12,k2stk c2mini" 2>&1 | q | tail -4
echo "== suite k2stk $(date +%H:%M:%S)"
$G --timeout 20 -- bash -c "cd $L/trees/k2stk && node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/dock > $L/readings/critic-r2/suite-k2stk.dock.txt 2>&1; echo rc=\$? >> $L/readings/critic-r2/suite-k2stk.dock.txt; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > $L/readings/critic-r2/suite-k2stk.tsc-src.txt 2>&1; echo rc=\$? >> $L/readings/critic-r2/suite-k2stk.tsc-src.txt" 2>&1 | q | tail -3
grep -E "Test Files|Tests |rc=" $L/readings/critic-r2/suite-k2stk.dock.txt; tail -1 $L/readings/critic-r2/suite-k2stk.tsc-src.txt
echo "chain done $(date +%H:%M:%S)"
