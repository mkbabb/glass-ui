#!/usr/bin/env bash
# witness.sh <chromium|webkit|firefox> <A|B|F>: round 2's browser witnesses, r1 (round 1's
# head) against head (round 2's), one probe after another, each closing its contexts and
# browser in a finally.
# A, the round's rows and the critic's should-fix reads:
# - expand: a quick press at an end-placed folded dock's trailing end as a hover opens it
#   (expandpress.mjs), six contexts;
# - rest: the folded root's corners against its plate's (restcorner.mjs), three shapes,
#   horizontal and vertical, light and dark, 1440 and 390;
# - paint: the expand's first frame and the fold's last against the folded rest
#   (paint.mjs), light and dark, at 1440 and at 390;
# - press: a seat pressed as the dock folds (pressprobe.mjs), with the read at the press;
# - frame: the dock lane's frame cells (frametap, presstap, shadow);
# - dock at 1440 and 390: the corner and press cells of the dock lane, light and dark.
# B, the paint read on release/11.2.1 before this landing (base, 4a9f4a5), then round 1's witnesses again: the capsule (fission/probe.mjs), the dock lane's cells at
#   its 1000 x 800 (dock/probe.mjs), its Reduce Motion corners and its round-1 cells.
# F, Firefox: the press between seats (cedit4, drag4, capgap) at 1000 x 800, light.
# Launch: STEPLOCK=1 guarded --timeout 60 -- bash witness.sh chromium A
#         guarded --exclusive webkit --timeout 60 -- python3 seatlock.py bash witness.sh webkit A
set -uo pipefail
E="$1"; G="$2"
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
O=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r2
cd "$T" || exit 1
LK=(); [ "${STEPLOCK:-}" = 1 ] && LK=(python3 "$T/r2/seatlock.py")
step() { local n="$1"; shift; echo "$(date '+%H:%M:%S') start $n"; ${LK[@]+"${LK[@]}"} "$@" > "$O/$n.log" 2>&1; echo "$(date '+%H:%M:%S') end $n rc $?"; }
export TREES=r1,head
if [ "$G" = A ]; then
  step expand-$E env PLACE=end INSET=18 HOLD=0 CTXS=light-1440-full,dark-1440-full,light-390-full,dark-390-full,light-1440-reduce,dark-390-reduce node r2/expandpress.mjs "$E" "$O/expand-$E.json"
  step rest-$E node r2/restcorner.mjs "$E" "$O/rest-$E.json"
  step paint-$E-1440 node r2/paint.mjs "$E" "$O/paint-$E-1440.json"
  step paint-$E-390 env VW=390 node r2/paint.mjs "$E" "$O/paint-$E-390.json"
  step press-$E node r2/pressprobe.mjs "$E" "$O/press-$E.json" light-1440-full,dark-390-reduce,dark-390-full
  step frame-$E node r2/frame.mjs "$E" "$O/frame-$E.json" frametap,presstap,shadow light
  S4=cedit4,drag4,capgap,cap-card-h-999,cap-rounded-h-999,cap-pill-h-999,cap-card-v-999,end:ovf-card-h-none,paint:cap-card-h-999,paint:cap-rounded-h-999
  for vp in 1440x900 390x844; do for sc in light dark; do
    step dock-$E-$vp-$sc env VP=$vp node r2/dock-probe.mjs "$E" "$O/dock-$E-$vp-$sc.json" "$S4" $sc
  done; done
elif [ "$G" = B ]; then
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
  step paint-$E-1440-base env TREES=base node r2/paint.mjs "$E" "$O/paint-$E-1440-base.json"
  step paint-$E-390-base env TREES=base VW=390 node r2/paint.mjs "$E" "$O/paint-$E-390-base.json"
  step fission-$E node fission/probe.mjs "$E" "$O/fission-$E.json" "$FC"
  step dock-$E-light node r2/dock-probe.mjs "$E" "$O/dock-$E-light.json" "$L" light
  step dock-$E-dark node r2/dock-probe.mjs "$E" "$O/dock-$E-dark.json" "$LD" dark
  step reduce-$E-light node dock/reduce.mjs "$E" "$O/reduce-$E-light.json" "$RL" light
  step reduce-$E-dark node dock/reduce.mjs "$E" "$O/reduce-$E-dark.json" cap-card-h-999,end:ovf-card-v-none dark
  step r1cells-$E node r2/r1probe.mjs "$E" "$O/r1cells-$E.json" sep,tabgap,ring,reserve,coarse,frame,framectrl
elif [ "$G" = F ]; then
  step dock-firefox-light node r2/dock-probe.mjs firefox "$O/dock-firefox-light.json" cedit4,drag4,capgap light
fi
echo "$(date '+%H:%M:%S') done $E $G"
