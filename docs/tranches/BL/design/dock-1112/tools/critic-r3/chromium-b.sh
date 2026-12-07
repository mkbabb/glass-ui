#!/usr/bin/env bash
# chromium-b.sh (critic round 3, second seat): the Chromium readings, one browser at a
# time in one guarded run: every cell light, a subset dark, and the Reduce Motion
# corners, on stack3 and cure3. Launch as  guarded --timeout 45 -- bash chromium-b.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/critic-r3; O=$D/readings/critic-r3
cd "$T"
TREES=stack3,cure3 node probe.mjs chromium "$O/b-chromium-light.json" "" light > "$O/b-chromium-light.log" 2>&1 || echo "light exit $?"
TREES=stack3,cure3 node probe.mjs chromium "$O/b-chromium-dark.json" cedit3,cap-card-h-999,ovf-card-v-none,end:ovf-card-h-none,end:ovf-rounded-v-999,cap-rounded-v-999 dark \
  > "$O/b-chromium-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs chromium "$O/b-chromium-reduce.json" cap-card-h-999,cap-card-v-none,ovf-card-h-none,ovf-card-v-999,end:ovf-card-h-none,end:ovf-rounded-h-999,cap-rounded-h-999,cap-pill-h-999 light \
  > "$O/b-chromium-reduce.log" 2>&1 || echo "reduce exit $?"
node reduce.mjs chromium "$O/b-chromium-reduce-dark.json" cap-card-h-999,ovf-card-h-none dark \
  > "$O/b-chromium-reduce-dark.log" 2>&1 || echo "reduce dark exit $?"
echo done
