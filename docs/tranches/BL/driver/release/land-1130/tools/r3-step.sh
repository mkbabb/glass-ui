#!/usr/bin/env bash
# r3-step.sh <log-name> <command...>: one heavy step of round 3, run while it holds the seat lock
# (readings/r3/.seat, a directory made atomically), so no two of this seat's heavy runs overlap,
# the WebKit batches included. A step waits while a WebKit batch holds the WebKit lock and has not
# ended, so the contended lock is never held idle behind it. The command runs as given (each one
# names its own guarded call).
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
LOCK="$R/readings/r3/.seat"
name=$1; shift
webkit_waiting() {
    local log
    for log in "$R/readings/r3/webkit2-run.log"; do
        grep -q "webkit lock held" "$log" 2>/dev/null && ! grep -q "guarded exit" "$log" && return 0
    done
    return 1
}
while webkit_waiting; do sleep 5; done
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
trap 'rmdir "$LOCK" 2>/dev/null' EXIT
echo "$(date +%H:%M:%S) $name start" >> "$R/readings/r3/steps.log"
"$@"
rc=$?
echo "$(date +%H:%M:%S) $name exit $rc" >> "$R/readings/r3/steps.log"
exit $rc
