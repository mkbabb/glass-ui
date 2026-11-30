#!/usr/bin/env bash
# r8-chain2.sh <chromium|webkit> (round 8 build seat): the second step, c8-probe.mjs (the scrim read on
# every frame) on the cure, over the phone and over repin-leave, on r8-chain.sh's trees and ports.
# Serves the trees inside each guarded call, so the guard stops them with it.
#   chromium  one guarded call; waits while this step's WebKit hold runs
#   webkit    one hold of the WebKit lock; once it holds the lock it waits for a Chromium run of
#             this seat in flight, so one heavy run at a time. Nothing is retried.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-r8"; L="$ITEM/tools/logs-r8"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=7; ENG=webkit ;; chromium) X=6; ENG=chromium ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P3=55${X}3; P5=55${X}5; P7=55${X}7
TREES="r8-cure:$P3 r8-phone:$P5 r8-repin:$P7"
for pair in $TREES; do [ -d "$T/${pair%%:*}/.git" ] || { echo "no tree ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$HERE/serve.sh\" \"$T/\$t\" \$p > \"$L/serve2-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$HERE\""
CELLS="set -x; node c8-probe.mjs $ENG cure=$P3,phone=$P5,repin=$P7 $D/c8f-$ENG.json"

case "$E" in
chromium)
    while [ -e "$L/wk2-started" ] && [ ! -e "$L/wk2-done" ]; do sleep 5; done
    while [ -e "$L/wk-started" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    set +e
    $G --timeout 20 -- bash -c "$SERVE; $CELLS" > "$L/chain2-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium2 rc=$rc"
    ;;
webkit)
    rm -f "$L/wk2-started" "$L/wk2-done"
    echo "$(date +%T) webkit2 queued"
    set +e
    $G --exclusive webkit --timeout 20 -- bash -c "touch \"$L/wk2-started\"; while [ -e \"$L/ch-step\" ]; do sleep 2; done; echo \"\$(date +%T) webkit2 holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit2 done\"" > "$L/chain2-webkit.log" 2>&1
    rc=$?
    touch "$L/wk2-done"
    echo "$(date +%T) webkit2 rc=$rc"
    ;;
esac
