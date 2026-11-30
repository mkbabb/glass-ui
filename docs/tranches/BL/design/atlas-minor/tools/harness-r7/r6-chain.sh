#!/usr/bin/env bash
# r6-chain.sh <chromium|webkit> (round 6 build seat). Serves the trees inside the guarded call,
# so the guard stops them with it, and runs this round's cells in one engine:
#   c5-tb (the head, 545x1), r6-cure (the head with the rows and the harness switch, 545x2),
#   r6-pbase (the head with the phone's cure and dock-frames', 545x3), r6-phone (the same with the
#   rows, 545x4); x is 4 for Chromium and 5 for WebKit.
# Chromium runs as steps; before each it waits while this seat's WebKit hold runs, and WebKit,
# once it holds the lock, waits for the Chromium step in flight to end. So one heavy run at a
# time, and WebKit keeps its place in the lock's queue. Nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r6"; L="$ITEM/tools/logs-r6"
G=~/.claude/guard/guarded
E="$1"
if [ "$E" = webkit ]; then X=5; else X=4; fi
P1=54${X}1; P2=54${X}2; P3=54${X}3; P4=54${X}4
SERVE="for pair in c5-tb:$P1 r6-cure:$P2 r6-pbase:$P3 r6-phone:$P4; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for p in $P1 $P2 $P3 $P4; do for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done; cd \"$HERE\""
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
RM="fold-rm-1440,fold-rm-atlas-1440,fold-rm-stop-1440,fold-rm-stop-atlas-1440"
TINT="node r6-tint.mjs $E base=$P1,cure=$P2 $D/tint-$E-light.json scheme=light \
 ; node r6-tint.mjs $E base=$P1,cure=$P2 $D/tint-$E-dark.json scheme=dark \
 ; node r6-tint.mjs $E base=$P1,cure=$P2 $D/tint-$E-light-rm.json scheme=light rm=1 \
 ; node probe.mjs $E $P2 $D/builder-$E-cure-sticky.json sticky-1440,sticky-390"
FOLD="node r6-fold.mjs $E $P2 $D/fold-$E-cure.json $RM"
PHONE="node probe.mjs $E $P4 $D/builder-$E-phone.json \
 ; node probe.mjs $E $P3 $D/builder-$E-pbase.json \
 ; node r5-probe.mjs $E pbase=$P3,phone=$P4 $D/r5-$E-phone.json sheet-390,sheet-heavy-390 $( [ "$E" = webkit ] && echo webkit || echo cpu ) \
 ; node r6-fold.mjs $E $P4 $D/held-$E-phone.json $HELD"

if [ "$E" = webkit ]; then
    rm -f "$L/wk-started" "$L/wk-done"
    echo "$(date +%T) webkit queued"
    $G --exclusive webkit --timeout 40 -- bash -c "touch \"$L/wk-started\"; while [ -e \"$L/ch-step\" ]; do sleep 2; done; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $TINT; $FOLD; $PHONE" > "$L/chain-webkit.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit rc=$rc"
else
    step() {
        while [ -e "$L/wk-started" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
        touch "$L/ch-step"
        $G --timeout 25 -- bash -c "$SERVE; $2" > "$L/chain-chromium-$1.log" 2>&1
        local rc=$?
        rm -f "$L/ch-step"
        echo "$(date +%T) chromium $1 rc=$rc"
    }
    step tint "$TINT"
    step fold "$FOLD"
    step phone "$PHONE"
fi
