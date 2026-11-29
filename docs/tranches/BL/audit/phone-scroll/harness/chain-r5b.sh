#!/usr/bin/env bash
# chain-r5b.sh: the fifth round's second chain, one guarded run at a time: the second
# Chromium pass, the WebKit batch (the machine-wide WebKit lock), then the unit suites on
# the plain, cured and combined trees.
cd "$(dirname "$0")"
~/.claude/guard/guarded --timeout 40 -- ./batch-r5-chromium-b.sh > logs/r5/batch-chromium-b.guard.log 2>&1
echo "chromium-b rc=$? $(date +%T)" >> logs/r5/chain.log
~/.claude/guard/guarded --exclusive webkit --timeout 85 -- ./batch-r5-webkit.sh > logs/r5/batch-webkit.guard.log 2>&1
echo "webkit rc=$? $(date +%T)" >> logs/r5/chain.log
for t in plain cure combined; do
    ~/.claude/guard/guarded --timeout 30 -- ./vitest-r5.sh ../trees/r3-$t logs/r5/vitest-$t.log > logs/r5/vitest-$t.guard.log 2>&1
    echo "vitest $t rc=$? $(date +%T)" >> logs/r5/chain.log
done
echo "chain-r5b end $(date +%T)" >> logs/r5/chain.log
