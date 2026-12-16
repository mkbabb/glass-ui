#!/usr/bin/env bash
# seat.sh <name> -- <command...>: run the command once this seat's lock (logs/.seat) is
# held, so no two heavy runs of this seat overlap; the lock goes on exit. Run INSIDE the
# guarded call, so a WebKit run holds the exclusive WebKit lock while it waits here.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
L=$R/logs; LOCK=$L/.seat
name=$1; shift; [ "${1:-}" = "--" ] && shift
echo "$(date '+%F %T') $name: guard admitted, waiting on the seat lock" >> "$L/runs.log"
until mkdir "$LOCK" 2>/dev/null; do sleep 5; done
trap 'rmdir "$LOCK" 2>/dev/null' EXIT
echo "$(date '+%F %T') $name: start" >> "$L/runs.log"
"$@"; rc=$?
echo "$(date '+%F %T') $name: exit $rc" >> "$L/runs.log"
exit $rc
