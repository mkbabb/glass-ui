#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part>: round 5's browser readings for one engine, each to
# readings/r5/<engine>-*.json. Run it under guarded (WebKit with --exclusive webkit), through
# seat.sh. Never stops on a failed probe, so every reading is taken.
#   a  this round's probe (probe.mjs): the chevron, rc.3 and the cure; the fold, 8 reads on
#      the cure and 3 on rc.3; the fold and the keyframes dock on the busy page, 8 reads each
#      on the cure; the rim's jump-then-write and throttled cells, rc.3 and the cure.
#   b  round 4's seat probe on the cure (the dock's fades, overlap and site seats, the quick
#      reopen) and round 4's critic-cells probe (the run, focus, the veil).
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r5"
E="$1"
if [ "$2" = a ]; then
    cd "$HERE" || exit 1
    REPS=8 node probe.mjs "$E" "$R/$E-fold.json" chev,fold b5-cure; echo "$E fold exit $?"
    REPS=3 node probe.mjs "$E" "$R/$E-fold-rc3.json" chev,fold r4-base; echo "$E fold-rc3 exit $?"
    BUSY=1 REPS=8 node probe.mjs "$E" "$R/$E-busy.json" fold,kfade b5-cure; echo "$E busy exit $?"
    node probe.mjs "$E" "$R/$E-rimx.json" rimx r4-base,b5-cure; echo "$E rimx exit $?"
else
    cd "$HERE/../r4" || exit 1
    node probe.mjs "$E" "$R/$E-seat.json" dock b5-cure; echo "$E seat exit $?"
    ONLY=quick node probe.mjs "$E" "$R/$E-quick.json" dock b5-cure; echo "$E quick exit $?"
    node probe-c.mjs "$E" "$R/$E-c.json" run,kfocus,focus,veil b5-cure; echo "$E -c exit $?"
fi
