#!/usr/bin/env bash
# witness.sh <chromium|webkit>: round 3's browser witnesses, one probe after another, each
# closing its contexts and browser in a finally. Trees: r2 is round 2's head (land2r2,
# release/11.2.1 at c19ea82d7 outside docs/), head this round's code head (land2r3).
# - menu: a capsule seat that opens on the press (a menu, a select) and one that opens on
#   the click (a popover) under a press as a hover opens the dock, and a press re-aimed
#   onto the seat mid-morph (r3/menupress.mjs), r2 and head, six contexts;
# - expand: round 2's cells, a quick press at an end-placed folded dock's trailing end as
#   a hover opens it, a capsule seat's click (r2/expandpress.mjs), head, six contexts;
# - press: a seat pressed as the dock folds (r2/pressprobe.mjs), head;
# - fission: the capsule's columns (fission/probe.mjs), head;
# - dbl: two quick presses on a press dock (r3/dblpress.mjs), head.
# Launch: STEPLOCK=1 guarded --timeout 60 -- bash witness.sh chromium
#         guarded --exclusive webkit --timeout 60 -- python3 seatlock.py bash witness.sh webkit
set -uo pipefail
E="$1"
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
O=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings/r3
cd "$T" || exit 1
LK=(); [ "${STEPLOCK:-}" = 1 ] && LK=(python3 "$T/r3/seatlock.py")
step() { local n="$1"; shift; echo "$(date '+%H:%M:%S') start $n"; ${LK[@]+"${LK[@]}"} "$@" > "$O/$n.log" 2>&1; echo "$(date '+%H:%M:%S') end $n rc $?"; }
SIX=light-1440-full,dark-1440-full,light-390-full,dark-390-full,light-1440-reduce,dark-390-reduce
step menu-$E env TREES=r2,head CTXS=$SIX node r3/menupress.mjs "$E" "$O/menu-$E.json"
step expand-$E env TREES=head PLACE=end INSET=18 HOLD=0 CTXS=$SIX node r2/expandpress.mjs "$E" "$O/expand-$E.json"
step press-$E env TREES=head node r2/pressprobe.mjs "$E" "$O/press-$E.json" light-1440-full,dark-390-reduce,dark-390-full
if [ "$E" = chromium ]; then
  FC=light-1440-fine-full,light-390-coarse-full,light-1440-fine-reduce,light-390-coarse-reduce,dark-1440-fine-full,dark-390-coarse-reduce
else
  FC=light-1440-fine-full,dark-390-coarse-reduce,light-1440-fine-reduce,dark-1440-fine-full
fi
step fission-$E env TREES=head node fission/probe.mjs "$E" "$O/fission-$E.json" "$FC"
step dbl-$E env TREE=head CTXS=light-1440-full,dark-390-full node r3/dblpress.mjs "$E" "$O/dbl-$E.json"
echo "$(date '+%H:%M:%S') done $E"
