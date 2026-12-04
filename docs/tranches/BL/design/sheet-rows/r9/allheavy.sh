#!/usr/bin/env bash
# allheavy.sh: round 9's heavy work in one heavy run, so it queues once: the builds
# (r9/builds.sh: the witness page at rel, mb and mb9, and the leave pages at mb9), then the
# units, the typecheck and the bytes (r9/heavy.sh). Logs: r9/readings/build.log, heavy.log.
#   guarded --timeout 75 -- bash r9/allheavy.sh
set -uo pipefail
R9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9"
echo "== $(date +%T) builds" > "$R9/readings/build.log"
bash "$R9/builds.sh" >> "$R9/readings/build.log" 2>&1; echo "exit $?" >> "$R9/readings/build.log"
echo "== $(date +%T) heavy" > "$R9/readings/heavy.log"
bash "$R9/heavy.sh" >> "$R9/readings/heavy.log" 2>&1; echo "exit $?" >> "$R9/readings/heavy.log"
