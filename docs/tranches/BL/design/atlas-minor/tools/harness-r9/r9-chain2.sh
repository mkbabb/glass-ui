#!/usr/bin/env bash
# r9-chain2.sh <chromium|webkit> (round 9, second pass). Serves trees inside one guarded call, so the
# guard stops them with it, one browser per probe run and a new context per cell:
#   r9-base    the head (b172fbfed) with MB-08                                       :57x1
#   r9-cure-b  r9-base with the rows as they stand (M-5, M-4 with the room-sized row, M-11-dialog) :57x3
# x is 8 for Chromium (its headless shell's software lane) and 9 for WebKit.
# Both engines: the rung change (r9-rung.mjs) on both trees and the builder's six Dialog cells on
# the cure. Chromium also: the cells its first run lost to a missing helper (the late plate, the
# held closes on the cure and the head, the phone route); WebKit read those in its first run.
#   chromium  one guarded browser run; it waits while this seat's WebKit run holds the lock
#   webkit    one hold of the WebKit lock (guarded --exclusive webkit); once it holds the lock it
#             waits for this seat's Chromium run in flight. Nothing is retried.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-r9"; T="$I/trees"; D="$I/tools/data-r9"; L="$I/tools/logs-r9"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=9 ;; chromium) X=8 ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P1=57${X}1; P3=57${X}3
TREES="r9-base:$P1 r9-cure-b:$P3"
for pair in $TREES; do [ -f "$T/${pair%%:*}/dist-demo/index.html" ] || { echo "not built: ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$H/serve.sh\" \"$T/\$t\" \$p > \"$L/serve2-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
DIALOG="dialog-1440,dialog-390,dialog-heavy-1440,dialog-heavy-390,dialog-deep-1440,dialog-rm-1440"
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
CELLS="set -x; node r9-rung.mjs $E base=$P1,cure=$P3 $D/rung-$E.json \
 ; node probe.mjs $E $P3 $D/builder-$E-cure-b.json $DIALOG"
[ "$E" = chromium ] && CELLS="$CELLS \
 ; node r7-zero.mjs $E cure=$P3 $D/zero-$E.json \
 ; node r6-fold.mjs $E $P3 $D/held-$E-cure.json $HELD \
 ; node r6-fold.mjs $E $P1 $D/held-$E-base.json $HELD \
 ; node r5-probe.mjs $E cure=$P3,base=$P1 $D/r5-$E.json sheet-390,sheet-heavy-390 cpu"

case "$E" in
chromium)
    while [ -e "$L/wk-holds" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    set +e
    $G --timeout 40 -- bash -c "$SERVE; $CELLS" > "$L/chain2-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium pass 2 rc=$rc"
    ;;
webkit)
    rm -f "$L/wk-holds" "$L/wk-done"
    echo "$(date +%T) webkit pass 2 queued"
    set +e
    $G --exclusive webkit --timeout 40 -- bash -c "while [ -e \"$L/ch-step\" ]; do sleep 2; done; touch \"$L/wk-holds\"; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit done\"" > "$L/chain2-webkit.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit pass 2 rc=$rc"
    ;;
esac
