#!/usr/bin/env bash
# chain-r6.sh: the sixth pass's guarded runs one after another (round 4 of the cure), so
# this seat never holds two heavy runs at once: after try-r6.sh, the cured tree's build,
# the Chromium battery,
# the WebKit battery (the machine-wide WebKit lock), then the unit suites on the plain,
# cured and combined trees, and the typecheck of the combined tree.
cd "$(dirname "$0")"
while pgrep -f "guarded --timeout 30 -- ./try-r6.sh" > /dev/null; do sleep 15; done
echo "chain-r6 start $(date +%T)" >> logs/r6/chain.log
# The cured tree's page is built again first: the lock's measure changed after try-r6.sh.
~/.claude/guard/guarded --timeout 20 -- ./build-tree.sh ../trees/r6-cure > logs/r6/build-cure-2.log 2>&1
echo "build cure rc=$? $(date +%T)" >> logs/r6/chain.log
~/.claude/guard/guarded --timeout 85 -- ./batch-r6-chromium.sh > logs/r6/batch-chromium.guard.log 2>&1
echo "chromium rc=$? $(date +%T)" >> logs/r6/chain.log
~/.claude/guard/guarded --exclusive webkit --timeout 85 -- ./batch-r6-webkit.sh > logs/r6/batch-webkit.guard.log 2>&1
echo "webkit rc=$? $(date +%T)" >> logs/r6/chain.log
for t in plain cure comb; do
    ~/.claude/guard/guarded --timeout 30 -- ./vitest-r6.sh ../trees/r6-$t logs/r6/vitest-$t.log > logs/r6/vitest-$t.guard.log 2>&1
    echo "vitest $t rc=$? $(date +%T)" >> logs/r6/chain.log
done
(cd ../trees/r6-comb && ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json) > logs/r6/tsc-comb.log 2>&1
echo "tsc comb rc=$? $(date +%T)" >> logs/r6/chain.log
echo "chain-r6 end $(date +%T)" >> logs/r6/chain.log
