#!/usr/bin/env bash
# chain.sh <engine>...: the round-9 critic's browser runs, one guarded run after another, WebKit under
# the machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r9/chain.log
for E in "$@"; do
    if [ "$E" = webkit ]; then
        echo "$(date +%T) start $E" >> "$LOG"
        $G --exclusive webkit --timeout 45 -- bash $L/tools/critic-r9/engine.sh "$E" > "$L/readings/critic-r9/$E.log" 2>&1
    else
        echo "$(date +%T) start $E" >> "$LOG"
        $G --timeout 45 -- bash $L/tools/critic-r9/engine.sh "$E" > "$L/readings/critic-r9/$E.log" 2>&1
    fi
    echo "$(date +%T) end $E rc=$?" >> "$LOG"
done
