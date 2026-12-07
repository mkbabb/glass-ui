#!/usr/bin/env bash
# runs2.sh: the round-2 critic's second set, one run at a time, each its own guarded call.
# Chromium: a reversal under Reduce Motion while the fade runs (rrprobe); the dock with a
# persistent-end seat at set values of T (film, pend=1); the vertical, right-to-left and
# overflowing cells (axes). Then one `guarded --exclusive webkit` call: the stack witness,
# the runtime seats and the persistent-end cells (moved here from runs.sh, whose own WebKit call
# I stopped while it waited for the lock), and the same three on the cure. A refused or stopped call is logged, not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/critic/r2
cd "$D" || exit 1
log() { echo "$1 exit $2 at $(date +%H:%M:%S)" >> "$D/runs2.log"; }
echo "start $(date +%H:%M:%S)" > "$D/runs2.log"
TREES=base,c2top,land-cure ~/.claude/guard/guarded --timeout 10 -- node rrprobe.mjs chromium "$D/rr-chromium.json" > "$D/rr-chromium.log" 2>&1; log rr-chromium $?
TREES=base,c2top QUERY="pend=1&hold=none" TAG=-pend ~/.claude/guard/guarded --timeout 10 -- node film.mjs chromium "$D/shots" light > "$D/film-chromium.log" 2>&1; log film-chromium $?
TREES=base,c2top ~/.claude/guard/guarded --timeout 10 -- node axes.mjs chromium "$D/axes-chromium.json" > "$D/axes-chromium.log" 2>&1; log axes-chromium $?
~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash -c '
  TREES=land1121,land-cure QUERY="hold=none" node probe.mjs webkit "'"$D"'/stack-webkit.json" light-1440-fine-full,dark-390-coarse-reduce,light-1440-fine-reduce > "'"$D"'/stack-webkit.log" 2>&1; echo "stack-webkit $? $(date +%H:%M:%S)"
  TREES=c2top node addprobe.mjs webkit "'"$D"'/add-webkit.json" light-1440-fine-full,dark-390-coarse-full > "'"$D"'/add-webkit.log" 2>&1; echo "add-webkit $? $(date +%H:%M:%S)"
  TREES=base,c2top QUERY="hold=none&pend=1" node probe.mjs webkit "'"$D"'/pend-webkit.json" light-1440-fine-full > "'"$D"'/pend-webkit.log" 2>&1; echo "pend-webkit $? $(date +%H:%M:%S)"
  TREES=c2top node rrprobe.mjs webkit "'"$D"'/rr-webkit.json" dark-390-coarse-reduce > "'"$D"'/rr-webkit.log" 2>&1; echo "rr-webkit $? $(date +%H:%M:%S)"
  TREES=c2top QUERY="pend=1&hold=none" TAG=-pend node film.mjs webkit "'"$D"'/shots" light > "'"$D"'/film-webkit.log" 2>&1; echo "film-webkit $? $(date +%H:%M:%S)"
  TREES=c2top node axes.mjs webkit "'"$D"'/axes-webkit.json" > "'"$D"'/axes-webkit.log" 2>&1; echo "axes-webkit $? $(date +%H:%M:%S)"
' >> "$D/runs2.log" 2>&1; log webkit-call $?
