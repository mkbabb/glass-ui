#!/usr/bin/env bash
# chain-r8.sh: round 6's runs after the builds (builds-r8.sh, stopped after its four
# builds): the browser lanes, Chromium then WebKit, then the unit suites of the cure on
# 11.1.1 and on 11.1.2, one guarded run after another. A run the guard refuses or stops is
# logged and the chain goes on; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/r8/chain.log
step() { local name="$1"; shift; echo "start $name $(date +%T)" >> $L; "$@" >> $L 2>&1; echo "end $name rc=$? $(date +%T)" >> $L; }
step chromium $G --timeout 90 -- ./lanes-r8.sh chromium
step webkit   $G --exclusive webkit --timeout 90 -- ./lanes-r8.sh webkit
for t in b6-cure b6-1112; do
    step "vitest $t" bash -c "cd ../trees/$t && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/r8/vitest-$t.log 2>&1"
done
echo "chain-r8 done $(date +%T)" >> $L
