#!/usr/bin/env bash
# yield.sh <guarded args>...: one run of this seat through g.sh that gives way to this seat's
# WebKit run. A WebKit run raises readings/wk.on once it holds the engine's lock, so it never
# waits on another run of the seat while holding it; a run here then stops (the guard ends its
# whole tree) and starts over when the flag is down. One heavy run of the seat at a time.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
ON=$D/readings/wk.on
while :; do
    while [ -f "$ON" ]; do sleep 5; done
    "$D/tools/g.sh" "$@" & pid=$!
    while kill -0 "$pid" 2>/dev/null; do
        if [ -f "$ON" ]; then
            pkill -TERM -P "$pid" 2>/dev/null || true
            kill -TERM "$pid" 2>/dev/null || true
            wait "$pid" 2>/dev/null || true
            echo "$(date '+%F %T') gave way to WebKit: $*" >> "$D/readings/yield.log"
            continue 2
        fi
        sleep 2
    done
    if wait "$pid"; then rc=0; else rc=$?; fi
    exit "$rc"
done
