#!/usr/bin/env bash
# chromium.sh: round 4's Chromium readings in one guarded run, one browser at a time:
# every cell light on the base (release/11.2.1's head), round 3's cure replayed on it and
# round 4's cure; a subset dark; the Reduce Motion corners on the base and round 4.
# Launch as  ~/.claude/guard/guarded --timeout 45 -- bash chromium.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/r4; O=$D/readings/r4
cd "$T"
node probe.mjs chromium "$O/chromium-light.json" "" light > "$O/chromium-light.log" 2>&1 || echo "light exit $?"
node probe.mjs chromium "$O/chromium-dark.json" cedit4,cap-card-h-999,end:ovf-card-h-none,end:ovf-card-v-none,end:ovf-rounded-v-999,cap-rounded-v-999 dark \
  > "$O/chromium-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs chromium "$O/chromium-reduce.json" cap-card-h-999,cap-card-v-none,ovf-card-h-none,ovf-card-v-999,end:ovf-card-h-none,end:ovf-card-v-none,end:ovf-rounded-h-999,cap-rounded-h-999,cap-pill-h-999 light \
  > "$O/chromium-reduce.log" 2>&1 || echo "reduce exit $?"
node reduce.mjs chromium "$O/chromium-reduce-dark.json" cap-card-h-999,end:ovf-card-v-none dark \
  > "$O/chromium-reduce-dark.log" 2>&1 || echo "reduce dark exit $?"
echo done
