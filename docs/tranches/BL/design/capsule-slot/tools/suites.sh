#!/usr/bin/env bash
# suites.sh: after the browser chain, the whole unit suite on trees/r4b (the head with GM-12) and
# trees/r4 (with M-26), one at a time under the guard, each to a JSON report; then the failing
# tests by name (failing.cjs).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
R=$L/readings/r4; G=~/.claude/guard/guarded
mkdir -p $R/suites
until grep -q 'chain done' $R/chain.log; do sleep 10; done
# First the round-3 cells whose code this round touched: the fold's armed corner (reverse, postures,
# cap), the hold beside the release's hold fix (hold), the press in flight and the dock that never
# folds (inflight, tracker), and the rims at rest; Chromium, then WebKit for reverse and postures.
P=$L/tools/probe.mjs
echo "extra chromium start $(date +%T)" >> $R/chain.log
(cd "$L" && $G --timeout 30 -- node "$P" chromium $R/chromium-extra.json "reverse,postures,cap,hold,inflight,tracker,rims" 390,1440 light,dark > $R/chromium-extra.log 2>&1)
echo "extra chromium exit $? $(date +%T)" >> $R/chain.log
(cd "$L" && $G --exclusive webkit --timeout 20 -- node "$P" webkit $R/webkit-extra.json "reverse,postures" 390,1440 light,dark > $R/webkit-extra.log 2>&1)
echo "extra webkit exit $? $(date +%T)" >> $R/chain.log
for t in r4b r4; do
  T=$L/trees/$t
  test -d "$T/.git" || exit 1
  echo "suite $t start $(date +%T)" >> $R/chain.log
  (cd "$T" && $G --timeout 40 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile=$R/suites/$t.vitest.json > $R/suites/$t.vitest.log 2>&1)
  echo "suite $t exit $? $(date +%T)" >> $R/chain.log
done
node $L/tools/failing.cjs $R/suites/r4b.vitest.json $R/suites/r4.vitest.json > $R/suites/failing.txt 2>&1
echo "suites done $(date +%T)" >> $R/chain.log
