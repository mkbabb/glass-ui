#!/usr/bin/env bash
# webkit.sh: round 4's Playwright WebKit readings, one browser at a time in one run:
# light on the base, round 3's cure and round 4's; dark and Reduce Motion on the base and
# round 4. Launch as  ~/.claude/guard/guarded --exclusive webkit --timeout 40 -- bash webkit.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/r4; O=$D/readings/r4
cd "$T"
node probe.mjs webkit "$O/webkit-light.json" \
  cedit4,end:ovf-card-v-none,end:ovf-card-v-999,end:ovf-card-h-none,end:ovf-rounded-h-999,end:ovf-pill-v-none,cap-card-h-none,cap-card-v-999,ovf-card-v-none,ovf-card-h-999,cap-rounded-v-999,cap-pill-v-999,nest light \
  > "$O/webkit-light.log" 2>&1 || echo "light exit $?"
TREES=base,r4 node probe.mjs webkit "$O/webkit-dark.json" cedit4,end:ovf-card-v-none,cap-card-h-999 dark \
  > "$O/webkit-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs webkit "$O/webkit-reduce.json" cap-card-h-999,end:ovf-card-v-none,end:ovf-card-h-none,cap-rounded-h-999 light \
  > "$O/webkit-reduce.log" 2>&1 || echo "reduce exit $?"
echo done
