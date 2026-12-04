#!/usr/bin/env bash
# chain-c.sh <engine>...: part C (tools/r7/engine-c.sh) for each engine, each its own guarded
# run (WebKit through its exclusive lock), one after another. A refused or stopped run is logged
# and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r7
G=~/.claude/guard/guarded
for e in "$@"; do
    log="$R/$e-C.log"
    echo "$(date +%T) start $e C" | tee -a "$R/chain.log"
    if [ "$e" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/r7/engine-c.sh" "$e" > "$log" 2>&1; rc=$?
    else
        $G --timeout 30 -- bash "$L/tools/r7/engine-c.sh" "$e" > "$log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $e C rc=$rc" | tee -a "$R/chain.log"
    grep -E 'REFUSED|killed|exit 1(24|37)' "$log" && echo "$(date +%T) $e C refused or stopped; not retried" | tee -a "$R/chain.log"
done
