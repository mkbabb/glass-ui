#!/usr/bin/env bash
# k9-chain.sh <chromium|webkit> (critic, round 9). Serves k9-base (the head with MB-08) and k9-cure
# (with the three rows) inside one guarded call, so the guard stops them with it; one browser per
# probe run and a new context per cell, both closed in finally. Nothing is retried.
#   r9-late.mjs   the late-body cells (120, 170, 220 ms, each with and without Reduce Motion; 170 on a
#                 dark page with and without), the builder's probe as it stands
#   r9-rung.mjs   the rung change, plain, across a 120 ms stall, on a busy page
#   k9-reopen.mjs this seat's reopen-in-mid-close cells
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-k9"; T="$I/trees"; D="$I/tools/data-k9"; L="$I/tools/logs-k9"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) X=7 ;; chromium) X=6 ;; *) echo "usage: $0 chromium|webkit" >&2; exit 2 ;; esac
P1=58${X}1; P3=58${X}3
for t in k9-base k9-cure; do [ -f "$T/$t/dist-demo/index.html" ] || { echo "not built: $t" >&2; exit 2; }; done
SERVE="\"$H/serve.sh\" \"$T/k9-base\" $P1 > \"$L/serve-base-$E.log\" 2>&1 & \"$H/serve.sh\" \"$T/k9-cure\" $P3 > \"$L/serve-cure-$E.log\" 2>&1 & \
 for p in $P1 $P3; do for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:\$p/ && break; sleep 1; done; done && cd \"$H\""
LATE="late120,late170,late220,late120-rm,late170-rm,late220-rm,late170-dark,late170-rm-dark"
CELLS="set -x; node r9-late.mjs $E base=$P1,cure=$P3 $D/late-$E.json $LATE \
 ; node r9-rung.mjs $E base=$P1,cure=$P3 $D/rung-$E.json \
 ; node k9-reopen.mjs $E base=$P1,cure=$P3 $D/reopen-$E.json"
echo "$(date '+%F %T') $E queued" >> "$L/runs.log"
set +e
if [ "$E" = webkit ]; then
    # One heavy run of this seat at a time: once it holds the lock it waits for this seat's
    # Chromium run in flight (the marker ch-run).
    $G --exclusive webkit --timeout 30 -- bash -c "while [ -e \"$L/ch-run\" ]; do sleep 2; done; echo \"\$(date '+%F %T') webkit holds the lock\" >> \"$L/runs.log\"; touch \"$L/wk-run\"; $SERVE; $CELLS" > "$L/chain-$E.log" 2>&1
    rc=$?; rm -f "$L/wk-run"
else
    while [ -e "$L/wk-run" ]; do sleep 2; done
    touch "$L/ch-run"
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain-$E.log" 2>&1
    rc=$?; rm -f "$L/ch-run"
fi
echo "$(date '+%F %T') $E rc=$rc" >> "$L/runs.log"
echo "$E rc=$rc"
