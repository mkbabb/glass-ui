#!/usr/bin/env bash
# k9-chain2.sh <chromium|webkit> (critic, round 9, second pass): the builder's six Dialog cells
# (probe.mjs) and the four held Dialog closes (r6-fold.mjs) on k9-cure, served inside one guarded
# call. One browser per probe run, a new context per cell, both closed in finally. Not retried.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
H="$I/tools/harness-k9"; T="$I/trees"; D="$I/tools/data-k9"; L="$I/tools/logs-k9"
G=~/.claude/guard/guarded
E="$1"
case "$E" in webkit) P=58773 ;; chromium) P=58763 ;; *) exit 2 ;; esac
[ -f "$T/k9-cure/dist-demo/index.html" ]
SERVE="\"$H/serve.sh\" \"$T/k9-cure\" $P > \"$L/serve2-cure-$E.log\" 2>&1 & for i in \$(seq 1 60); do curl -s -o /dev/null http://127.0.0.1:$P/ && break; sleep 1; done && cd \"$H\""
CELLS="set -x; node probe.mjs $E $P $D/builder-$E.json dialog-1440,dialog-390,dialog-heavy-1440,dialog-heavy-390,dialog-deep-1440,dialog-rm-1440 \
 ; node r6-fold.mjs $E $P $D/held-$E.json dialog-held-escape-1440,dialog-held-scrim-1440,dialog-held-button-1440,dialog-held-back-1440"
echo "$(date '+%F %T') pass2 $E queued" >> "$L/runs.log"
set +e
if [ "$E" = webkit ]; then
    $G --exclusive webkit --timeout 30 -- bash -c "while [ -e \"$L/ch-run\" ]; do sleep 2; done; echo \"\$(date '+%F %T') pass2 webkit holds the lock\" >> \"$L/runs.log\"; touch \"$L/wk-run\"; $SERVE; $CELLS" > "$L/chain2-$E.log" 2>&1
    rc=$?; rm -f "$L/wk-run"
else
    while [ -e "$L/wk-run" ]; do sleep 2; done
    touch "$L/ch-run"
    $G --timeout 30 -- bash -c "$SERVE; $CELLS" > "$L/chain2-$E.log" 2>&1
    rc=$?; rm -f "$L/ch-run"
fi
echo "$(date '+%F %T') pass2 $E rc=$rc" >> "$L/runs.log"
echo "$E rc=$rc"
