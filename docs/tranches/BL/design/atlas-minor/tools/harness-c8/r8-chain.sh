#!/usr/bin/env bash
# r8-chain.sh <build|chromium|webkit> (round 8 build seat). Serves this round's trees inside each
# guarded call, so the guard stops them with it, and runs the round's cells in one engine:
#   r8-base  (the head, 980ecba68)                                   :55x1
#   r8-r7    (the head with round 7's cure.patch)                    :55x2
#   r8-cure  (the head with this round's rows)                       :55x3
#   r8-phone (the head, the phone's cure, dock-frames', the rows)    :55x5
#   r8-rbase (the head with repin-leave's release patch)             :55x6
#   r8-repin (r8-rbase with the rows, M-5 merged over repin-leave)   :55x7
# x is 6 for Chromium (its software lane) and 7 for WebKit.
#   build     builds the six trees (build-tree.sh), one guarded call
#   chromium  one guarded call; waits while a WebKit hold of this seat runs
#   webkit    one hold of the WebKit lock; once it holds the lock it waits for a Chromium run of
#             this seat in flight, so one heavy run at a time. Nothing is retried.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r8"; L="$ITEM/tools/logs-r8"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=7; ENG=webkit ;; *) X=6; ENG=chromium ;; esac
P1=55${X}1; P2=55${X}2; P3=55${X}3; P5=55${X}5; P6=55${X}6; P7=55${X}7
TREES="r8-base:$P1 r8-r7:$P2 r8-cure:$P3 r8-phone:$P5 r8-rbase:$P6 r8-repin:$P7"
for pair in $TREES; do [ -d "$T/${pair%%:*}/.git" ] || { echo "no tree ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$HERE\""
DIALOG="dialog-1440,dialog-390,dialog-heavy-1440,dialog-heavy-390,dialog-deep-1440,dialog-rm-1440"
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
SHEETHELD="sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
CELLS="set -x; node c7-probe.mjs $ENG base=$P1,r7=$P2 $D/c8-$ENG-red.json scrimhold,scrimhold-rm,secondpress,secondpress-rm \
 ; node c7-probe.mjs $ENG cure=$P3,phone=$P5,repin=$P7 $D/c8-$ENG.json \
 ; node r7-zero.mjs $ENG r7=$P2,cure=$P3,phone=$P5,repin=$P7 $D/zero-$ENG.json \
 ; node probe.mjs $ENG $P3 $D/builder-$ENG-cure.json $DIALOG \
 ; node probe.mjs $ENG $P5 $D/builder-$ENG-phone.json $DIALOG \
 ; node probe.mjs $ENG $P7 $D/builder-$ENG-repin.json $DIALOG \
 ; node probe.mjs $ENG $P6 $D/builder-$ENG-rbase.json $DIALOG \
 ; node r6-fold.mjs $ENG $P5 $D/held-$ENG-phone.json $HELD \
 ; node r6-fold.mjs $ENG $P7 $D/held-$ENG-repin.json $HELD \
 ; node r6-fold.mjs $ENG $P6 $D/held-$ENG-rbase.json $SHEETHELD \
 ; node r5-probe.mjs $ENG rbase=$P6,repin=$P7 $D/r5-$ENG-repin.json sheet-390,sheet-heavy-390 cpu"

case "$E" in
build)
    $G --timeout 20 -- bash -c "set -e; for t in r8-base r8-r7 r8-cure r8-phone r8-rbase r8-repin; do \"$HERE/build-tree.sh\" \"$T/\$t\" > \"$L/build-\$t.log\" 2>&1 && echo \"built \$t\"; done"
    ;;
chromium)
    while [ -e "$L/wk-started" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    set +e
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium rc=$rc"
    ;;
webkit)
    rm -f "$L/wk-started" "$L/wk-done"
    echo "$(date +%T) webkit queued"
    set +e
    $G --exclusive webkit --timeout 30 -- bash -c "touch \"$L/wk-started\"; while [ -e \"$L/ch-step\" ]; do sleep 2; done; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit done\"" > "$L/chain-webkit.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit rc=$rc"
    ;;
*) echo "usage: $0 build|chromium|webkit" >&2; exit 2 ;;
esac
