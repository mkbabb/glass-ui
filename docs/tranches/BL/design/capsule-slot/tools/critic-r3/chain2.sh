#!/usr/bin/env bash
# chain2.sh: after the grp run exits, WebKit's phases on the held 16 ms page clock.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
R=$L/readings/critic-r3
until grep -q 'grp exit' $R/chain.log; do sleep 5; done
echo "webkit held phases queued $(date +%T)" >> $R/chain.log
PHASES_HELD=1 ~/.claude/guard/guarded --exclusive webkit --timeout 20 -- node $L/tools/critic-r3/probe.mjs webkit $R/webkit-phases-held.json phases 390,1440 light,dark > $R/webkit-phases-held.log 2>&1
echo "webkit held phases exit $? $(date +%T)" >> $R/chain.log
