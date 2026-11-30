#!/usr/bin/env bash
# c8-chain.sh <chromium|webkit> <first|phone> (round 8 critic). Serves trees inside one guarded call, so
# the guard stops them with it, and runs the cells in one engine:
#   first  the late-body and dark cells on the builder's built r8-base (the head, 980ecba68), r8-r7
#          (round 7's cure) and r8-cure (the rows), whose src trees and witness pages equal this
#          seat's c8-base, c8-r7 and c8-cure (git rev-parse HEAD:src, diff of demo/__am)  :55x1-3
#   phone  the over-phone cells on c8-phone (the head, the phone's cure 6bc97806, dock-frames'
#          src and tests, the rows with M-4's over-phone cut)                              :55x5
#   fix    the critic's trial (c8-fix: c8-cure with the lead left running after the hold lets go,
#          and stopped at the handover; not a patch of this lane's): the late-body cells and
#          c8-probe.mjs's held-plate cells                                                   :55x4
# x is 8 for Chromium (its software lane) and 9 for WebKit.
#   chromium  one guarded browser run
#   webkit    one hold of the WebKit lock (guarded --exclusive webkit); it waits for this seat's
#             Chromium run in flight, so one browser run at a time. Nothing is retried.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/harness-c8
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
T="$I/trees"; D="$I/tools/data-c8"; L="$I/tools/logs-c8"
G=~/.claude/guard/guarded
E="$1"; W="${2:-first}"
case "$E" in webkit) X=9; ENG=webkit ;; chromium) X=8; ENG=chromium ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P1=55${X}1; P2=55${X}2; P3=55${X}3; P4=55${X}4; P5=55${X}5
case "$W" in
first) TREES="r8-base:$P1 r8-r7:$P2 r8-cure:$P3" ;;
phone) TREES="c8-phone:$P5" ;;
fix) TREES="c8-fix:$P4" ;;
*) echo "usage: $0 chromium|webkit first|phone|fix" >&2; exit 2 ;;
esac
for pair in $TREES; do [ -f "$T/${pair%%:*}/dist-demo/index.html" ] || { echo "not built: ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$H/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E-$W.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
LATE="late120,late170,late220,late120-rm,late170-rm,late220-rm"
DARK="scrimhold-dark,closeheld-dark,scrimhold-dark-rm,late170-dark"
DIALOG="dialog-1440,dialog-390,dialog-heavy-1440,dialog-heavy-390,dialog-deep-1440,dialog-rm-1440"
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
FIRST="set -x; node c8c-probe.mjs $ENG base=$P1,r7=$P2,cure=$P3 $D/late-$ENG.json $LATE \
 ; node c8c-probe.mjs $ENG cure=$P3 $D/dark-$ENG.json $DARK"
PHONE="set -x; node c8c-probe.mjs $ENG phone=$P5 $D/late-$ENG-phone.json $LATE \
 ; node c8-probe.mjs $ENG phone=$P5 $D/c8-$ENG-phone.json \
 ; node r7-zero.mjs $ENG phone=$P5 $D/zero-$ENG-phone.json \
 ; node probe.mjs $ENG $P5 $D/builder-$ENG-phone.json $DIALOG \
 ; node r6-fold.mjs $ENG $P5 $D/held-$ENG-phone.json $HELD \
 ; node r5-probe.mjs $ENG phone=$P5 $D/r5-$ENG-phone.json sheet-390,sheet-heavy-390 cpu"
FIX="set -x; node c8c-probe.mjs $ENG fix=$P4 $D/late-$ENG-fix.json $LATE \
 ; node c8-probe.mjs $ENG fix=$P4 $D/c8-$ENG-fix.json"
case "$W" in first) CELLS="$FIRST" ;; phone) CELLS="$PHONE" ;; fix) CELLS="$FIX" ;; esac

case "$E" in
chromium)
    while [ -e "$L/wk-holds" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    set +e
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain-chromium-$W.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium rc=$rc"
    ;;
webkit)
    rm -f "$L/wk-holds" "$L/wk-done"
    echo "$(date +%T) webkit queued"
    set +e
    $G --exclusive webkit --timeout 30 -- bash -c "while [ -e \"$L/ch-step\" ]; do sleep 2; done; touch \"$L/wk-holds\"; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit done\"" > "$L/chain-webkit-$W.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit rc=$rc"
    ;;
esac
