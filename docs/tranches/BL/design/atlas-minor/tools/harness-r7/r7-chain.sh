#!/usr/bin/env bash
# r7-chain.sh <chromium|webkit|webkit2|gpu> (round 7 build seat). Serves this round's trees inside
# the guarded call, so the guard stops them with it, and runs the round's cells in one engine:
#   r7-base  (the head)                                     :54x1
#   r7-r6    (round 6's final source)                       :54x2
#   r7-cure  (the head with round 7's rows, harness switch) :54x3
#   r7-pbase (the head with the phone's cure, dock-frames') :54x4
#   r7-phone (r7-pbase with the rows, M-4 over the phone)   :54x5
#   r7-sbase (r7-pbase with the phone's slide.patch)        :54x6
#   r7-slide (r7-sbase with the rows, M-5 over the slide)   :54x7
# x is 7 for Chromium (and its GPU lane) and 8 for WebKit.
#   webkit   hold 1: the tint, the late plate, the fold, the phone cells
#   webkit2  hold 2: the slide cells, the fold's cost, the grow, the plate's sharpness
#   chromium the same cells as both holds, as steps, in Chromium's software lane
#   gpu      the grow and the plate's sharpness on Chromium's GPU lane
# Chromium runs as steps; before each it waits while a WebKit hold of this seat runs, and
# WebKit, once it holds the lock, waits for the Chromium step in flight to end. So one heavy run
# at a time, and WebKit keeps its place in the lock's queue. Nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r7"; L="$ITEM/tools/logs-r7"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit|webkit2) X=8; ENG=webkit; LANE=webkit ;; gpu) X=7; ENG=chromium; LANE=gpu ;; *) X=7; ENG=chromium; LANE=cpu ;; esac
P1=54${X}1; P2=54${X}2; P3=54${X}3; P4=54${X}4; P5=54${X}5; P6=54${X}6; P7=54${X}7
TREES="r7-base:$P1 r7-r6:$P2 r7-cure:$P3 r7-pbase:$P4 r7-phone:$P5 r7-sbase:$P6 r7-slide:$P7"
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$HERE\""
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
SHEETHELD="sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
FOLDCELLS="fold-resize-1440,fold-grain-1440,fold-drag-1440,fold-atlas-1440,fold-rm-1440,fold-rm-atlas-1440,fold-rm-stop-1440,fold-rm-stop-atlas-1440"
TINT="node r7-tint.mjs $ENG base=$P1,r6=$P2,cure=$P3 $D/tint-$ENG-light.json scheme=light \
 ; node r7-tint.mjs $ENG base=$P1,r6=$P2,cure=$P3 $D/tint-$ENG-dark.json scheme=dark \
 ; node r7-tint.mjs $ENG base=$P1,r6=$P2,cure=$P3 $D/tint-$ENG-light-rm.json scheme=light rm=1 \
 ; node probe.mjs $ENG $P3 $D/builder-$ENG-cure-sticky.json sticky-1440,sticky-390"
ZERO="node r7-zero.mjs $ENG base=$P1,r6=$P2,cure=$P3,phone=$P5 $D/zero-$ENG.json"
FOLD="node r6-fold.mjs $ENG $P3 $D/fold-$ENG-cure.json $FOLDCELLS"
PHONE="node probe.mjs $ENG $P5 $D/builder-$ENG-phone.json \
 ; node probe.mjs $ENG $P4 $D/builder-$ENG-pbase.json \
 ; node r5-probe.mjs $ENG pbase=$P4,phone=$P5 $D/r5-$ENG-phone.json sheet-390,sheet-heavy-390 $LANE \
 ; node r6-fold.mjs $ENG $P5 $D/held-$ENG-phone.json $HELD"
SLIDE="node r5-probe.mjs $ENG sbase=$P6,slide=$P7 $D/r5-$ENG-slide.json sheet-390,sheet-heavy-390 $LANE \
 ; node r6-fold.mjs $ENG $P7 $D/held-$ENG-slide.json $SHEETHELD \
 ; node r6-fold.mjs $ENG $P6 $D/held-$ENG-sbase.json $SHEETHELD"
COST="node r5-probe.mjs $ENG cure=$P3 $D/foldcost-$ENG.json foldcost-glass-1-1440,foldcost-glass-2-1440,foldcost-atlas-1-1440,foldcost-atlas-2-1440 $LANE"
GROW="node r5-probe.mjs $ENG base=$P1,cure=$P3 $D/grow-$E.json grow-small-1440,grow-atlas-1440,grow-small-busy25-1440,grow-atlas-busy25-1440 $LANE"
BLUR="STOPAT=0.7,0.85,0.95,0.99 node r5-blur.mjs $ENG $P3 $D/blur-$E-cure.json $LANE $( [ "$ENG" = webkit ] && echo 1,2 || echo 1,1.25,2 )"

wkhold() {
    local tag="$1" body="$2"
    rm -f "$L/wk-started" "$L/wk-done"
    echo "$(date +%T) $tag queued"
    $G --exclusive webkit --timeout 45 -- bash -c "touch \"$L/wk-started\"; while [ -e \"$L/ch-step\" ]; do sleep 2; done; echo \"\$(date +%T) $tag holds the lock\"; $SERVE; $body; echo \"\$(date +%T) $tag done\"" > "$L/chain-$tag.log" 2>&1
    local rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) $tag rc=$rc"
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
webkit) wkhold webkit "$TINT; $ZERO; $FOLD; $PHONE" ;;
webkit2) wkhold webkit2 "$SLIDE; $COST; $GROW; $BLUR" ;;
gpu) step grow "$GROW; $BLUR" ;;
*)
    step tint "$TINT"
    step zero "$ZERO"
    step fold "$FOLD"
    step phone "$PHONE"
    step slide "$SLIDE; $COST"
    ;;
esac
