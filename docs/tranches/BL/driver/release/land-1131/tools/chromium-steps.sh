#!/usr/bin/env bash
# chromium-steps.sh [step...]: the Chromium readings (tools/batch.sh chromium), each step its
# own guarded browser run under this seat's lock. Before each step it yields to the WebKit
# batch: once that batch is admitted by the guard (it holds the machine-wide WebKit lock),
# the next Chromium step waits for it to finish, so the lock is never held idle.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
L=$R/logs
STEPS=${*:-press firm rows dock look browser exits}
WK=${WK:-batch-webkit}   # the WebKit run's seat name to yield to
wk_live() {
    grep -q "$WK: guard admitted" "$L/runs.log" && ! grep -q "$WK: exit" "$L/runs.log"
}
for s in $STEPS; do
    while wk_live; do sleep 15; done
    "$HOME/.claude/guard/guarded" --timeout 40 -- bash "$R/tools/seat.sh" "chromium-$s" -- \
        bash "$R/tools/batch.sh" chromium "$s" >> "$L/guard.chromium.txt" 2>&1
    echo "$(date '+%F %T') chromium step $s: guarded exit $?" >> "$L/runs.log"
done
