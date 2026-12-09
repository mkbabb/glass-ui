#!/usr/bin/env bash
# r5-step.sh <log-name> <command...>: one heavy step of round 5, run while it holds the seat lock
# (readings/r5/.seat, a directory made atomically), so no two of this seat's heavy runs overlap,
# the WebKit batch included. A step waits while the WebKit batch holds the WebKit lock and has
# not ended, so the contended lock is never held idle behind it. The command names its own
# guarded call.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
LOCK="$R/readings/r5/.seat"
name=$1; shift
webkit_waiting() {
    local log="$R/readings/r5/webkit-run.log"
    grep -q "webkit lock held" "$log" 2>/dev/null && ! grep -q "batch end" "$log"
}
while webkit_waiting; do sleep 5; done
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
trap 'rmdir "$LOCK" 2>/dev/null' EXIT
echo "$(date +%H:%M:%S) $name start" >> "$R/readings/r5/steps.log"
"$@"
rc=$?
echo "$(date +%H:%M:%S) $name exit $rc" >> "$R/readings/r5/steps.log"
exit $rc
