#!/usr/bin/env bash
# c9b-chain.sh <chromium|webkit> (critic, round 9, second round). Serves three trees this seat
# built (c9b-base: the head with MB-08; c9b-r9a: with the first build round's rows; c9b-cure:
# with this round's rows), inside one guarded call, so the guard stops them with it, and runs
# every cell in one engine, one browser per probe run and a new context per cell (each probe
# closes both in finally). Ports 58x1..3, x 8 for Chromium and 9 for WebKit.
#   chromium  one guarded browser run; it waits while this seat's WebKit run holds the lock
#   webkit    one hold of the WebKit lock (guarded --exclusive webkit); once it holds the lock it
#             waits for this seat's Chromium run in flight, so one browser runs at a time.
# Nothing is retried.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-c9b"; T="$I/trees"; D="$I/tools/data-c9b"; L="$I/tools/logs-c9b"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=9 ;; chromium) X=8 ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P1=58${X}1; P2=58${X}2; P3=58${X}3
TREES="c9b-base:$P1 c9b-r9a:$P2 c9b-cure:$P3"
for pair in $TREES; do [ -f "$T/${pair%%:*}/dist-demo/index.html" ] || { echo "not built: ${pair%%:*}" >&2; exit 2; }; done
SERVE="for pair in $TREES; do t=\${pair%%:*}; p=\${pair##*:}; \"$H/serve.sh\" \"$T/\$t\" \$p > \"$L/serve-\$t-$E.log\" 2>&1 & done; \
 for pair in $TREES; do p=\${pair##*:}; for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
LATE="late120,late170,late220,late120-rm,late170-rm,late220-rm"
DARK="scrimhold-dark,closeheld-dark,scrimhold-dark-rm,late170-dark,late170-dark-rm"
CELLS="set -x; node k9-reopen.mjs $E base=$P1,r9a=$P2,cure=$P3 $D/reopen-$E.json \
 ; node c9b-reopen.mjs $E base=$P1,cure=$P3 $D/reopen2-$E.json \
 ; node c9b-leave.mjs $E r9a=$P2,cure=$P3 $D/leave-$E.json \
 ; node r9-late.mjs $E base=$P1,cure=$P3 $D/late-$E.json $LATE \
 ; node r9-late.mjs $E cure=$P3 $D/dark-$E.json $DARK \
 ; node r9-rung.mjs $E base=$P1,cure=$P3 $D/rung-$E.json"
case "$E" in
chromium)
    while [ -e "$L/wk-holds" ] && [ ! -e "$L/wk-done" ]; do sleep 5; done
    touch "$L/ch-step"
    echo "$(date +%T) chromium starts" >> "$L/runs.log"
    set +e
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain-chromium.log" 2>&1
    rc=$?
    rm -f "$L/ch-step"
    echo "$(date +%T) chromium rc=$rc" >> "$L/runs.log"
    ;;
webkit)
    rm -f "$L/wk-holds" "$L/wk-done"
    echo "$(date +%T) webkit queued" >> "$L/runs.log"
    set +e
    $G --exclusive webkit --timeout 30 -- bash -c "while [ -e \"$L/ch-step\" ]; do sleep 2; done; touch \"$L/wk-holds\"; echo \"\$(date +%T) webkit holds the lock\" >> \"$L/runs.log\"; $SERVE; $CELLS; echo \"\$(date +%T) webkit cells done\" >> \"$L/runs.log\"" > "$L/chain-webkit.log" 2>&1
    rc=$?
    touch "$L/wk-done"
    echo "$(date +%T) webkit rc=$rc" >> "$L/runs.log"
    ;;
esac
