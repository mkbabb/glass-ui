#!/usr/bin/env bash
# chain.sh <engine>... (round 10): this round's browser runs, one guarded run after another, WebKit
# under the machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r10/chain.log
for E in "$@"; do
    echo "$(date +%T) start $E" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 45 -- bash $L/tools/r10/engine.sh "$E" > "$L/readings/r10/$E.log" 2>&1
    else
        $G --timeout 45 -- bash $L/tools/r10/engine.sh "$E" > "$L/readings/r10/$E.log" 2>&1
    fi
    echo "$(date +%T) end $E rc=$?" >> "$LOG"
done
