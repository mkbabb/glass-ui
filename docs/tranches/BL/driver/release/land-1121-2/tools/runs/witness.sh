#!/usr/bin/env bash
# witness.sh <chromium|webkit>: the landed lanes' browser witnesses on the head, one browser
# at a time in one run, each probe closing its contexts and browser in a finally:
# - press: a seat pressed as the dock folds (pressprobe.mjs), 11.2.0 against the head;
# - recut: the capsule dock's corners at the morph's ends (recut/paint.mjs), the capsule
#   alone (fission, RED) against the head;
# - fission: the capsule's witness (fission/probe.mjs), release/11.2.1 before this landing
#   (base) against the head, light and dark, 1440 and 390, full and reduced motion;
# - dock: the dock lane's cells (dock/probe.mjs; drag4 and cedit4 for the narrowed press),
#   light and dark, and its Reduce Motion corners (dock/reduce.mjs).
# Launch: STEPLOCK=1 guarded --timeout 80 -- bash witness.sh chromium
#         guarded --exclusive webkit --timeout 80 -- python3 seatlock.py bash witness.sh webkit
set -uo pipefail
E="$1"
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
O=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings
cd "$T" || exit 1
# STEPLOCK=1 takes this seat's lock per step, not for the whole run (the Chromium run, so a
# WebKit run the guard admits waits at most one step); a run under seatlock.py leaves it unset.
LK=(); [ "${STEPLOCK:-}" = 1 ] && LK=(python3 "$T/runs/seatlock.py")
step() { local n="$1"; shift; echo "$(date '+%H:%M:%S') start $n"; ${LK[@]+"${LK[@]}"} "$@" > "$O/$n.log" 2>&1; echo "$(date '+%H:%M:%S') end $n rc $?"; }
step press/$E env TREES=v1120,head node pressprobe.mjs "$E" "$O/press/$E.json" light-1440-full,dark-390-reduce
step recut/$E env TREES=fission,head node recut/paint.mjs "$E" "$O/recut/$E.json"
if [ "$E" = chromium ]; then
  FC=light-1440-fine-full,light-390-coarse-full,light-1440-fine-reduce,light-390-coarse-reduce,dark-1440-fine-full,dark-390-coarse-reduce
  L=cedit4,drag4,nest,capgap
  for s in card rounded; do for a in h v; do for c in 999 none; do L=$L,cap-$s-$a-$c; done; done; done
  for a in h v; do for c in 999 none; do L=$L,ovf-card-$a-$c; done; done
  for s in pill rounded card; do for a in h v; do L=$L,end:ovf-$s-$a-none; done; done
  L=$L,plain-pill-h-none,plain-card-h-none,rtl:cap-card-h-999,rtl:end:ovf-card-h-none
  L=$L,paint:cap-card-h-999,paint:cap-rounded-h-999,paint:cap-pill-h-999,paint:cap-card-v-999,rtlpaint:cap-card-h-999
  LD=cedit4,drag4,cap-card-h-999,cap-rounded-v-999,end:ovf-card-v-none,end:ovf-card-h-none,paint:cap-card-h-999,paint:cap-rounded-h-999
  RL=cap-card-h-999,cap-card-v-none,end:ovf-card-h-none,end:ovf-card-v-none,cap-rounded-h-999,cap-pill-h-999
else
  FC=light-1440-fine-full,dark-390-coarse-reduce,light-1440-fine-reduce,dark-1440-fine-full
  L=cedit4,drag4,capgap,cap-card-h-999,cap-rounded-h-999,ovf-card-h-999,end:ovf-card-v-none,end:ovf-card-h-none,rtl:cap-card-h-999,paint:cap-card-h-999,paint:cap-rounded-h-999,paint:cap-pill-h-999
  LD=cedit4,drag4,cap-card-h-999,end:ovf-card-v-none,paint:cap-card-h-999
  RL=cap-card-h-999,end:ovf-card-v-none,cap-rounded-h-999
fi
step fission/$E env TREES=base,head node fission/probe.mjs "$E" "$O/fission/$E.json" "$FC"
step dock/$E-light env TREES=base,head node dock/probe.mjs "$E" "$O/dock/$E-light.json" "$L" light
step dock/$E-dark env TREES=base,head node dock/probe.mjs "$E" "$O/dock/$E-dark.json" "$LD" dark
step dock/$E-reduce env TREES=base,head node dock/reduce.mjs "$E" "$O/dock/$E-reduce.json" "$RL" light
step dock/$E-reduce-dark env TREES=base,head node dock/reduce.mjs "$E" "$O/dock/$E-reduce-dark.json" cap-card-h-999,end:ovf-card-v-none dark
step dock/$E-r1 env TREES=base,head node dock/r1probe.mjs "$E" "$O/dock/$E-r1.json" sep,tabgap,ring,reserve,coarse,frame,framectrl
echo "$(date '+%H:%M:%S') done"
# The dock/$E-r1 step (added at 05:19, after the Chromium run had started, so this note is at the end
# and no earlier byte moved): the dock lane's round-1 cells for the separators, the tab gap, the
# ring, data-reserve, the coarse floor and the frame tap (dock/r1probe.mjs, pages from dock/r1page.sh).
