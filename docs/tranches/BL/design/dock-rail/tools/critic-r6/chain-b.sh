#!/usr/bin/env bash
# chain-b.sh: part B in the order Chromium then WebKit, each its own guarded run (WebKit through its
# exclusive lock), one browser of this seat live at a time. Used when the shared WebKit lock was held
# by another session's long run. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r6
R=$L/readings/critic-r6
G=~/.claude/guard/guarded
for e in chromium webkit; do
    log="$R/$e-B.log"
    echo "$(date +%T) start $e B" | tee -a "$R/chain.log"
    if [ "$e" = webkit ]; then
        $G --exclusive webkit --timeout 40 -- bash "$C/engine.sh" "$e" B > "$log" 2>&1; rc=$?
    else
        $G --timeout 40 -- bash "$C/engine.sh" "$e" B > "$log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $e B rc=$rc" | tee -a "$R/chain.log"
    grep -E 'REFUSED|killed|exit 1(24|37)' "$log" && echo "$(date +%T) $e B refused or stopped; not retried" | tee -a "$R/chain.log"
done
echo "$(date +%T) chain done" | tee -a "$R/chain.log"
