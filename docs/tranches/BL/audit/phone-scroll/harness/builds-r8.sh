#!/usr/bin/env bash
# builds-r8.sh: round 6's builds and unit runs, one guarded run after another; a step the
# guard refuses or stops is logged and the chain goes on; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/r8/builds.log
step() { local name="$1"; shift; echo "start $name $(date +%T)" >> $L; "$@" >> $L 2>&1; echo "end $name rc=$? $(date +%T)" >> $L; }
for t in b6-cure b6-plain b6-r5 b6-1112; do step "build $t" $G --timeout 20 -- ./build-r8.sh ../trees/$t; done
for t in b6-cure b6-1112; do
    step "tsc $t" bash -c "cd ../trees/$t && $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > ../../harness/logs/r8/tsc-$t.log 2>&1"
    step "vitest $t" bash -c "cd ../trees/$t && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/r8/vitest-$t.log 2>&1"
done
echo "builds done $(date +%T)" >> $L
