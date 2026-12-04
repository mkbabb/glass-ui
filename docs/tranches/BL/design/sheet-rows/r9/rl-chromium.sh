#!/usr/bin/env bash
# rl-chromium.sh: once the WebKit run of r9/chain.sh has ended (so no WebKit run of this seat
# stands beside it), the detented sheet's leave cells on mb9 in Chromium, under the guard.
set -uo pipefail
SR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows"
cd "$SR" || exit 9
until grep -q "webkit exit" r9/readings/chain-run.log; do sleep 15; done
echo "$(date +%T) chromium leave cells queued"
~/.claude/guard/guarded --timeout 30 -- bash r9/run-rl.sh mb9 chromium lf,wait,kwait,x; echo "$(date +%T) chromium leave cells exit $?"
