#!/usr/bin/env bash
# chain.sh (round 14): every browser read of this round, one guarded run after another: WebKit's parts in one
# run under the machine's WebKit lock (taken once), then Chromium's in one run; one browser per probe inside
# each. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r14/chain.log
E=${1:-both}
part() { # <engine> <part>: one part, its log beside the readings
    echo "$(date +%T) start $1 $2" >> "$LOG"
    bash "$L/tools/r14/engine.sh" "$1" "$2" > "$L/readings/r14/$1-$2.log" 2>&1
    echo "$(date +%T) end $1 $2 rc=$?" >> "$LOG"
}
export -f part; export L LOG
if [ "$E" != chromium ]; then
    echo "$(date +%T) queue webkit" >> "$LOG"
    $G --exclusive webkit --timeout 45 -- bash -c 'for p in mech veil fade leak; do part webkit $p; done' webkit; echo "$(date +%T) webkit run rc=$?" >> "$LOG"
fi
if [ "$E" != webkit ]; then
    echo "$(date +%T) queue chromium" >> "$LOG"
    $G --timeout 45 -- bash -c 'for p in mech veil fade leak idle; do part chromium $p; done' chromium; echo "$(date +%T) chromium run rc=$?" >> "$LOG"
fi
echo "$(date +%T) chain done" >> "$LOG"
