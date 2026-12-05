#!/usr/bin/env bash
# chain.sh (round 17, a copy of round 16's): this round's browser reads, one guarded run after another: WebKit's
# parts in one run under the machine's WebKit lock, then Chromium's in one run; one browser per probe inside each.
# PARTS picks the parts, the first argument the engine (webkit, chromium or both). A refused or stopped run is logged
# and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r17/chain.log
E=${1:-both}
PARTS="${PARTS:-write shadow rf plain c14 rt s3 veil fold}"
part() { # <engine> <part>: one part, its log beside the readings
    echo "$(date +%T) start $1 $2" >> "$LOG"
    bash "$L/tools/r17/engine.sh" "$1" "$2" > "$L/readings/r17/$1-$2.log" 2>&1
    echo "$(date +%T) end $1 $2 rc=$?" >> "$LOG"
}
export -f part; export L LOG PARTS
if [ "$E" != chromium ]; then
    echo "$(date +%T) queue webkit ($PARTS)" >> "$LOG"
    $G --exclusive webkit --timeout 45 -- bash -c 'for p in $PARTS; do part webkit $p; done' webkit; echo "$(date +%T) webkit run rc=$?" >> "$LOG"
fi
if [ "$E" != webkit ]; then
    echo "$(date +%T) queue chromium ($PARTS)" >> "$LOG"
    $G --timeout 45 -- bash -c 'for p in $PARTS; do part chromium $p; done' chromium; echo "$(date +%T) chromium run rc=$?" >> "$LOG"
fi
echo "$(date +%T) chain done" >> "$LOG"
