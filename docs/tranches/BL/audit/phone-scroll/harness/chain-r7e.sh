#!/usr/bin/env bash
# chain-r7e.sh: round 5's runs on the final source (each leg's first sample held to the
# next frame), one guarded run after another; a step the guard refuses or stops is logged
# and the chain goes on; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/r7/chain-e.log
step() { local name="$1"; shift; echo "start $name $(date +%T)" >> $L; "$@" >> $L 2>&1; echo "end $name rc=$? $(date +%T)" >> $L; }
step build    $G --timeout 20 -- ./build-tree.sh ../trees/r7-cure
step vitest   bash -c "cd ../trees/r7-cure && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/r7/vitest-cure.log 2>&1"
step chromium $G --timeout 90 -- ./lanes-r7.sh chromium
step webkit   $G --exclusive webkit --timeout 90 -- ./lanes-r7.sh webkit
echo "chain-e done $(date +%T)" >> $L
