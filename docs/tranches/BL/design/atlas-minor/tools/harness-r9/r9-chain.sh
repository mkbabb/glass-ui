#!/usr/bin/env bash
# r9-chain.sh <chromium|webkit> (round 9). Serves trees inside one guarded call, so the guard stops
# them with it, and runs every cell in one engine, one browser per probe run and a new context per
# cell (each probe closes both in finally):
#   r9-base  the head (release/11.2.0 at b172fbfed) with MB-08                       :56x1
#   r9-r8    r9-base with M-5 and round 8's M-4 (the lead stops when the hold lets go) :56x2
#   r9-cure  r9-base with the rows: M-5, M-4, M-11-dialog                             :56x3
# x is 8 for Chromium (its headless shell's software lane) and 9 for WebKit.
#   chromium  one guarded browser run; it waits while this seat's WebKit run holds the lock
#   webkit    one hold of the WebKit lock (guarded --exclusive webkit); once it holds the lock it
#             waits for this seat's Chromium run in flight, so one browser runs at a time.
# Nothing is retried.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-r9"; T="$I/trees"; D="$I/tools/data-r9"; L="$I/tools/logs-r9"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=9 ;; chromium) X=8 ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P1=56${X}1; P2=56${X}2; P3=56${X}3
TREES="r9-base:$P1 r9-r8:$P2 r9-cure:$P3"
for pair in $TREES; do [ -f "$T/${pair%%:*}/dist-demo/index.html" ] || { echo "not built: ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$H/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
LATE="late120,late170,late220,late120-rm,late170-rm,late220-rm"
DARK="scrimhold-dark,closeheld-dark,scrimhold-dark-rm,late170-dark,late170-dark-rm"
DIALOG="dialog-1440,dialog-390,dialog-heavy-1440,dialog-heavy-390,dialog-deep-1440,dialog-rm-1440"
HELD="dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440,sheet-held-escape-390,sheet-held-scrim-390,sheet-held-button-390,sheet-held-back-390"
CELLS="set -x; node r9-late.mjs $E base=$P1,r8=$P2,cure=$P3 $D/late-$E.json $LATE \
 ; node r9-late.mjs $E base=$P1,cure=$P3 $D/dark-$E.json $DARK \
 ; node c8-probe.mjs $E cure=$P3 $D/held-plate-$E.json \
 ; node r7-zero.mjs $E cure=$P3 $D/zero-$E.json \
 ; node probe.mjs $E $P3 $D/builder-$E-cure.json $DIALOG \
 ; node r6-fold.mjs $E $P3 $D/held-$E-cure.json $HELD \
 ; node r6-fold.mjs $E $P1 $D/held-$E-base.json $HELD \
 ; node r5-probe.mjs $E cure=$P3,base=$P1 $D/r5-$E.json sheet-390,sheet-heavy-390 cpu"

case "$E" in
chromium)
    while [ -e "$L/wk-holds" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    set +e
    $G --timeout 40 -- bash -c "$SERVE; $CELLS" > "$L/chain-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium rc=$rc"
    ;;
webkit)
    rm -f "$L/wk-holds" "$L/wk-done"
    echo "$(date +%T) webkit queued"
    set +e
    $G --exclusive webkit --timeout 40 -- bash -c "while [ -e \"$L/ch-step\" ]; do sleep 2; done; touch \"$L/wk-holds\"; echo \"\$(date +%T) webkit holds the lock\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit done\"" > "$L/chain-webkit.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit rc=$rc"
    ;;
esac
