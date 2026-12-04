#!/usr/bin/env bash
# chain-e.sh <engine>...: round 9's third pass, one guarded run after another, WebKit under the
# machine's WebKit lock (engine-e.sh). A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r9/chain.log
mkdir -p $L/readings/r9/c3
for E in "$@"; do
    ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start pass-3 $E" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 45 -- bash $L/tools/r9/engine-e.sh "$E" > "$L/readings/r9/c3/$E.log" 2>&1
    echo "$(date +%T) end pass-3 $E rc=$?" >> "$LOG"
done
