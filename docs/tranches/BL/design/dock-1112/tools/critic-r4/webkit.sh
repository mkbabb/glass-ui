#!/usr/bin/env bash
# webkit.sh (critic round 4): the WebKit readings, one browser at a time in one run, on
# c4-h1121 (base) and c4-cure: light and dark capsule, editing, drag and paint cells, and
# the Reduce Motion corners. Launch as
#   guarded --exclusive webkit --timeout 40 -- bash webkit.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/critic-r4; O=$D/readings/critic-r4
cd "$T"
node probe.mjs webkit "$O/webkit-light.json" \
  cedit4,drag4,cap-card-h-999,cap-rounded-h-999,ovf-card-h-999,end:ovf-card-v-none,end:ovf-card-v-999,end:ovf-card-h-none,rtl:cap-card-h-999,rtl:end:ovf-card-h-none,paint:cap-card-h-999,paint:cap-rounded-h-999,paint:cap-pill-h-999,nest light \
  > "$O/webkit-light.log" 2>&1 || echo "light exit $?"
node probe.mjs webkit "$O/webkit-dark.json" cedit4,drag4,cap-card-h-999,end:ovf-card-v-none,paint:cap-card-h-999 dark \
  > "$O/webkit-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs webkit "$O/webkit-reduce.json" cap-card-h-999,end:ovf-card-v-none,cap-rounded-h-999 light \
  > "$O/webkit-reduce.log" 2>&1 || echo "reduce exit $?"
echo done
