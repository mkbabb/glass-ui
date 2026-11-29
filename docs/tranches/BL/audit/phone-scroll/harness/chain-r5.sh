#!/usr/bin/env bash
# chain-r5.sh: runs the fifth round's guarded batches one after another, so this seat
# never holds two heavy runs at once: Chromium, then the WebKit batch (the machine-wide
# WebKit lock), then the unit suites on the plain, cured and combined trees.
cd "$(dirname "$0")"
while pgrep -f "phone-scroll/harness.*try-(r5|dbg).sh|guarded --timeout [0-9]+ -- ./try-(r5|dbg).sh" > /dev/null; do sleep 15; done
~/.claude/guard/guarded --timeout 85 -- ./batch-r5-chromium.sh > logs/r5/batch-chromium.guard.log 2>&1
echo "chromium rc=$? $(date +%T)" >> logs/r5/chain.log
~/.claude/guard/guarded --exclusive webkit --timeout 80 -- ./batch-r5-webkit.sh > logs/r5/batch-webkit.guard.log 2>&1
echo "webkit rc=$? $(date +%T)" >> logs/r5/chain.log
for t in plain cure combined; do
    ~/.claude/guard/guarded --timeout 30 -- ./vitest-r5.sh ../trees/r3-$t logs/r5/vitest-$t.log > logs/r5/vitest-$t.guard.log 2>&1
    echo "vitest $t rc=$? $(date +%T)" >> logs/r5/chain.log
done
