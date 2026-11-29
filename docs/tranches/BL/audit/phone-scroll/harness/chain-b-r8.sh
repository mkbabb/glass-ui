#!/usr/bin/env bash
# chain-b-r8.sh: the rest of round 6's runs after chain-r8.sh's Chromium lanes: the
# re-aim lane read again in Chromium (its first read missed the trigger), the WebKit lanes,
# then the unit suites of the cure on 11.1.1 and on 11.1.2. One guarded run after another;
# a run the guard refuses or stops is logged and the chain goes on; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/r8/chain.log
step() { local name="$1"; shift; echo "start $name $(date +%T)" >> $L; "$@" >> $L 2>&1; echo "end $name rc=$? $(date +%T)" >> $L; }
step "reaim chromium" $G --timeout 20 -- ./batch-r8.sh chromium witness-r8.mjs reaim gpu
step webkit $G --exclusive webkit --timeout 90 -- ./lanes-r8.sh webkit
for t in b6-cure b6-1112; do
    step "vitest $t" bash -c "cd ../trees/$t && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/r8/vitest-$t.log 2>&1"
done
echo "chain-b-r8 done $(date +%T)" >> $L
