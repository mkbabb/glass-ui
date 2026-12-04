#!/usr/bin/env bash
# chain.sh <engine>...: round 9's browser runs, one guarded run after another, WebKit under the
# machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r9/chain.log
for E in "$@"; do
    ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start $E" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 45 -- bash $L/tools/r9/engine.sh "$E" > "$L/readings/r9/$E.log" 2>&1
    echo "$(date +%T) end $E rc=$?" >> "$LOG"
done
