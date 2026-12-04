#!/usr/bin/env bash
# chain.sh <engine>... (the round-10 critic): each engine's reads as one guarded run, one after
# another; WebKit under the machine's WebKit lock. A refused or stopped run is logged, not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r10/chain.log
for E in "$@"; do
    echo "$(date +%T) start $E" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 45 -- bash $L/tools/critic-r10/engine.sh "$E" > "$L/readings/critic-r10/$E.log" 2>&1
    else
        $G --timeout 45 -- bash $L/tools/critic-r10/engine.sh "$E" > "$L/readings/critic-r10/$E.log" 2>&1
    fi
    echo "$(date +%T) end $E rc=$?" >> "$LOG"
done
