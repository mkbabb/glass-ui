#!/usr/bin/env bash
# r7-more.sh <webkit2|cpu|gpu> (round 7 build seat): the cells r7-chain.sh's first WebKit hold
# and its Chromium steps do not carry, on the same trees and ports (r7-chain.sh's header).
#   webkit2  WebKit's second hold: the slide cells, the fold's cost, the grain switches, the grow,
#            the plate's sharpness
#   cpu      Chromium's software lane: the grain switches, the grow, the plate's sharpness, and
#            M-7's finger (r5-touch.mjs, Chromium only)
#   gpu      Chromium's GPU lane: the grow and the plate's sharpness
# The coordination is r7-chain.sh's, on the same marker files, so it holds against that
# script's runs in flight: a Chromium step waits while a WebKit hold runs, and a WebKit hold,
# once it has the lock, waits for the Chromium step in flight. The guard's lock is a flock, not
# a queue, so this hold can take it before the first one does; then it leaves the markers as
# it found them, so the first hold still holds Chromium off while it runs. Nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r7"; L="$ITEM/tools/logs-r7"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit2) X=8; ENG=webkit; LANE=webkit ;; gpu) X=7; ENG=chromium; LANE=gpu ;; cpu) X=7; ENG=chromium; LANE=cpu ;; *) echo "usage: $0 webkit2|cpu|gpu" >&2; exit 2 ;; esac
P1=54${X}1; P2=54${X}2; P3=54${X}3; P4=54${X}4; P5=54${X}5; P6=54${X}6; P7=54${X}7
TREES="r7-base:$P1 r7-r6:$P2 r7-cure:$P3 r7-pbase:$P4 r7-phone:$P5 r7-sbase:$P6 r7-slide:$P7"
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$HERE\""
SHEETHELD="sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
SLIDE="node r5-probe.mjs $ENG sbase=$P6,slide=$P7 $D/r5-$ENG-slide.json sheet-390,sheet-heavy-390 $LANE \
 ; node r6-fold.mjs $ENG $P7 $D/held-$ENG-slide.json $SHEETHELD \
 ; node r6-fold.mjs $ENG $P6 $D/held-$ENG-sbase.json $SHEETHELD"
COST="node r5-probe.mjs $ENG cure=$P3 $D/foldcost-$ENG.json foldcost-glass-1-1440,foldcost-glass-2-1440,foldcost-atlas-1-1440,foldcost-atlas-2-1440 $LANE"
GRAIN="node r5-probe.mjs $ENG cure=$P3 $D/grain-$ENG.json grain-task-1-1440,grain-task-2-1440,grain-raf-1-1440,grain-raf-2-1440,grain-late-1-1440,grain-late-2-1440,grain-atlas-1-1440,grain-atlas-2-1440 $LANE"
GROW="node r5-probe.mjs $ENG base=$P1,cure=$P3 $D/grow-$E.json grow-small-1440,grow-atlas-1440,grow-small-busy25-1440,grow-atlas-busy25-1440 $LANE"
BLUR="STOPAT=0.7,0.85,0.95,0.99 node r5-blur.mjs $ENG $P3 $D/blur-$E-cure.json $LANE $( [ "$ENG" = webkit ] && echo 1,2 || echo 1,1.25,2 )"
TOUCH="node r5-touch.mjs base=$P1,cure=$P3 $D/touch-chromium.json"

hold2() {
    echo "$(date +%T) $E queued"
    $G --exclusive webkit --timeout 45 -- bash -c "
        if grep -q 'holds the lock' \"$L/chain-webkit.log\" 2>/dev/null; then
            first=done
            for i in \$(seq 1 30); do [ -e \"$L/wk-done\" ] && break; sleep 1; done
            rm -f \"$L/wk-done\"
        else
            first=waiting
        fi
        touch \"$L/wk-started\"
        while [ -e \"$L/ch-step\" ]; do sleep 2; done
        echo \"\$(date +%T) $E holds the lock (the first hold \$first)\"
        $SERVE; $SLIDE; $COST; $GRAIN; $GROW; $BLUR
        echo \"\$(date +%T) $E done\"
        if [ \$first = done ]; then touch \"$L/wk-done\"; else rm -f \"$L/wk-started\"; fi" > "$L/chain-$E.log" 2>&1
    echo "$(date +%T) $E rc=$?"
}
step() {
    while [ -e "$L/wk-started" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    $G --timeout 30 -- bash -c "$SERVE; $2" > "$L/chain-$E-$1.log" 2>&1
    local rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) $E $1 rc=$rc"
}
case "$E" in
webkit2) hold2 ;;
cpu) step grain "$GRAIN"; step grow "$GROW; $BLUR"; step touch "$TOUCH" ;;
gpu) step grow "$GROW; $BLUR" ;;
esac
