#!/usr/bin/env bash
# chain-b.sh (round 10): engine-b.sh in Chromium then WebKit, one guarded run after the other, WebKit
# under the machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r10/chain.log
for E in chromium webkit; do
    echo "$(date +%T) start burn $E" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 20 -- bash $L/tools/r10/engine-b.sh "$E" > "$L/readings/r10/painted/$E-burn.log" 2>&1
    else
        $G --timeout 20 -- bash $L/tools/r10/engine-b.sh "$E" > "$L/readings/r10/painted/$E-burn.log" 2>&1
    fi
    echo "$(date +%T) end burn $E rc=$?" >> "$LOG"
done
