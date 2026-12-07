#!/usr/bin/env bash
# webkit-b.sh (critic round 3, second seat): the WebKit readings, run one after another in
# one guarded run (one browser at a time): light and dark capsule and editing cells on
# stack3 and cure3, and the Reduce Motion corners. Launch as
#   guarded --exclusive webkit --timeout 60 -- bash webkit-b.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/critic-r3; O=$D/readings/critic-r3
cd "$T"
TREES=stack3,cure3 node probe.mjs webkit "$O/b-webkit-light.json" \
  cedit3,cap-card-h-none,cap-card-v-999,ovf-card-v-none,ovf-card-h-999,end:ovf-card-h-none,end:ovf-card-v-999,end:ovf-rounded-h-999,cap-rounded-v-999,cap-pill-v-999 light \
  > "$O/b-webkit-light.log" 2>&1 || echo "light exit $?"
TREES=stack3,cure3 node probe.mjs webkit "$O/b-webkit-dark.json" cedit3,cap-card-h-999,ovf-card-h-none,end:ovf-card-h-none dark \
  > "$O/b-webkit-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs webkit "$O/b-webkit-reduce.json" cap-card-h-999,cap-card-v-none,ovf-card-h-none,end:ovf-card-h-none,cap-rounded-h-999,cap-pill-h-999 light \
  > "$O/b-webkit-reduce.log" 2>&1 || echo "reduce exit $?"
echo done
