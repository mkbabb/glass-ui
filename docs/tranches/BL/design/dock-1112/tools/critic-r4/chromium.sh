#!/usr/bin/env bash
# chromium.sh (critic round 4): the Chromium readings, one browser at a time in one run, on
# c4-h1121 (base) and c4-cure: light (the capsule cells, RTL, editing, drag, paint and the
# cast read), dark (a subset) and the Reduce Motion corners. Launch as
#   guarded --timeout 40 -- bash chromium.sh
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
T=$D/tools/critic-r4; O=$D/readings/critic-r4
cd "$T"
L=cedit4,drag4,nest,castread,capgap
for s in card rounded; do for a in h v; do for c in 999 none; do L=$L,cap-$s-$a-$c; done; done; done
for a in h v; do for c in 999 none; do L=$L,ovf-card-$a-$c; done; done
for s in pill rounded card; do for a in h v; do for c in 999 none; do L=$L,end:ovf-$s-$a-$c; done; done; done
L=$L,plain-pill-h-none,plain-pill-v-none,plain-card-h-none,plain-card-v-none
L=$L,rtl:cap-card-h-999,rtl:cap-rounded-h-999,rtl:cap-pill-h-999,rtl:ovf-card-h-none,rtl:end:ovf-card-h-none,rtl:end:ovf-card-h-999,rtl:end:ovf-rounded-h-none,rtl:end:ovf-pill-h-none
L=$L,paint:cap-card-h-999,paint:cap-rounded-h-999,paint:cap-pill-h-999,paint:cap-card-v-999,paint:cap-rounded-v-999,rtlpaint:cap-card-h-999,rtlpaint:cap-rounded-h-999
node probe.mjs chromium "$O/chromium-light.json" "$L" light > "$O/chromium-light.log" 2>&1 || echo "light exit $?"
node probe.mjs chromium "$O/chromium-dark.json" \
  cedit4,drag4,cap-card-h-999,cap-rounded-v-999,end:ovf-card-v-none,end:ovf-card-h-none,paint:cap-card-h-999,paint:cap-rounded-h-999 dark \
  > "$O/chromium-dark.log" 2>&1 || echo "dark exit $?"
node reduce.mjs chromium "$O/chromium-reduce.json" cap-card-h-999,cap-card-v-none,end:ovf-card-h-none,end:ovf-card-v-none,cap-rounded-h-999,cap-pill-h-999 light \
  > "$O/chromium-reduce.log" 2>&1 || echo "reduce exit $?"
node reduce.mjs chromium "$O/chromium-reduce-dark.json" cap-card-h-999,end:ovf-card-v-none dark \
  > "$O/chromium-reduce-dark.log" 2>&1 || echo "reduce dark exit $?"
echo done
