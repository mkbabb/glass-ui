#!/usr/bin/env bash
# runs.sh: the round-2 critic's browser runs, one at a time, each its own guarded call.
# Chromium (headless shell) first, then one `guarded --exclusive webkit` call for Playwright
# WebKit. A refused or stopped call is logged and not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/critic/r2
cd "$D" || exit 1
log() { echo "$1 exit $2 at $(date +%H:%M:%S)" >> "$D/runs.log"; }
TREES=land1121,land-cure QUERY="hold=none" ~/.claude/guard/guarded --timeout 20 -- node probe.mjs chromium "$D/stack-chromium.json" > "$D/stack-chromium.log" 2>&1; log stack-chromium $?
TREES=base,c2top QUERY="hold=none&pend=1" ~/.claude/guard/guarded --timeout 10 -- node probe.mjs chromium "$D/pend-chromium.json" light-1440-fine-full,dark-390-coarse-reduce > "$D/pend-chromium.log" 2>&1; log pend-chromium $?
TREES=base,c2top ~/.claude/guard/guarded --timeout 10 -- node addprobe.mjs chromium "$D/add-chromium.json" > "$D/add-chromium.log" 2>&1; log add-chromium $?
~/.claude/guard/guarded --exclusive webkit --timeout 25 -- bash -c '
  TREES=land1121,land-cure QUERY="hold=none" node probe.mjs webkit "'"$D"'/stack-webkit.json" light-1440-fine-full,dark-390-coarse-reduce,light-1440-fine-reduce > "'"$D"'/stack-webkit.log" 2>&1; echo "stack-webkit $? $(date +%H:%M:%S)"
  TREES=c2top node addprobe.mjs webkit "'"$D"'/add-webkit.json" light-1440-fine-full,dark-390-coarse-full > "'"$D"'/add-webkit.log" 2>&1; echo "add-webkit $? $(date +%H:%M:%S)"
  TREES=base,c2top QUERY="hold=none&pend=1" node probe.mjs webkit "'"$D"'/pend-webkit.json" light-1440-fine-full > "'"$D"'/pend-webkit.log" 2>&1; echo "pend-webkit $? $(date +%H:%M:%S)"
' >> "$D/runs.log" 2>&1; log webkit-call $?
