#!/usr/bin/env bash
# chain.sh <step>...: round 7's browser runs, one after another, each its own guarded run
# (WebKit through its exclusive lock), so only one browser of this seat is live at a time. A
# step is "<engine> <part>". A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r7
G=~/.claude/guard/guarded
for step in "$@"; do
    set -- $step
    log="$R/$1-$2.log"
    echo "$(date +%T) start $1 $2" | tee -a "$R/chain.log"
    if [ "$1" = webkit ]; then
        $G --exclusive webkit --timeout 40 -- bash "$L/tools/r7/engine.sh" "$1" "$2" > "$log" 2>&1; rc=$?
    else
        $G --timeout 40 -- bash "$L/tools/r7/engine.sh" "$1" "$2" > "$log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $1 $2 rc=$rc" | tee -a "$R/chain.log"
    grep -E 'REFUSED|killed|exit 1(24|37)' "$log" && echo "$(date +%T) $1 $2 refused or stopped; not retried" | tee -a "$R/chain.log"
done
echo "$(date +%T) chain done" | tee -a "$R/chain.log"
