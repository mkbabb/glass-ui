#!/usr/bin/env bash
# webkit2b.sh: the rest of webkit2.sh's Playwright WebKit runs, as two `guarded --exclusive
# webkit` calls. The webkit lock goes to whichever waiter wins it, not in turn, and each of
# webkit2.sh's calls waited 10 to 20 minutes for it, so its seven remaining calls go as two:
#   1. probe.mjs people=1, 3, 6 on base2 and b1, one browser at a time (one node each);
#   2. probe.mjs hold=none on r1on2 and b1, all six contexts, one browser.
# A refused or stopped call is logged; nothing is retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission
export R=$L/readings/r2
cd "$L" || exit 1
~/.claude/guard/guarded --exclusive webkit --timeout 20 -- bash -c '
  for n in 1 3 6; do
    TREES=base2,b1 DWELL=0 QUERY="people=$n&hold=none" node tools/probe.mjs webkit "$R/people$n-webkit.json" \
      light-1440-fine-full,dark-390-coarse-full,light-390-coarse-reduce > "$R/people$n-webkit.log" 2>&1
    echo "people=$n exit $? at $(date +%H:%M:%S)"
  done' > "$R/people-webkit.log" 2>&1
echo "people call exit $? at $(date +%H:%M:%S)" >> "$R/people-webkit.log"
TREES=r1on2,b1 QUERY="hold=none" ~/.claude/guard/guarded --exclusive webkit --timeout 25 -- node tools/probe.mjs webkit "$R/witness-webkit.json" \
  light-1440-fine-full,light-390-coarse-full,light-1440-fine-reduce,light-390-coarse-reduce,dark-1440-fine-full,dark-390-coarse-reduce > "$R/witness-webkit.log" 2>&1
echo "witness call exit $? at $(date +%H:%M:%S)" >> "$R/witness-webkit.log"
