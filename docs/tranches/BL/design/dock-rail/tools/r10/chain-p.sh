#!/usr/bin/env bash
# chain-p.sh <engine>... (round 10): engine-p.sh per engine, one guarded run after another, WebKit
# under the machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r10/chain.log
mkdir -p $L/readings/r10/painted
for E in "$@"; do
    echo "$(date +%T) start painted $E" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 45 -- bash $L/tools/r10/engine-p.sh "$E" > "$L/readings/r10/painted/$E.log" 2>&1
    else
        $G --timeout 45 -- bash $L/tools/r10/engine-p.sh "$E" > "$L/readings/r10/painted/$E.log" 2>&1
    fi
    echo "$(date +%T) end painted $E rc=$?" >> "$LOG"
done
