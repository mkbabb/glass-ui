#!/usr/bin/env bash
# seat.sh <name> -- <command...>: run once this critic's lock (critic-r2/logs/.seat) is held, so
# no two heavy runs of this seat overlap. Run INSIDE the guarded call.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131/critic-r2/logs
name=$1; shift; [ "${1:-}" = "--" ] && shift
echo "$(date '+%F %T') $name: admitted, waiting on the seat lock" >> "$L/runs.log"
until mkdir "$L/.seat" 2>/dev/null; do sleep 5; done
trap 'rmdir "$L/.seat" 2>/dev/null' EXIT
echo "$(date '+%F %T') $name: start" >> "$L/runs.log"
"$@"; rc=$?
echo "$(date '+%F %T') $name: exit $rc" >> "$L/runs.log"
exit $rc
