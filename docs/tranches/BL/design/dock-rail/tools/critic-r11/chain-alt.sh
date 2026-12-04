#!/usr/bin/env bash
# chain-alt.sh (the round-11 critic): engine-alt.sh in Chromium, then WebKit, one guarded run after another.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r11/chain.log
for E in chromium webkit; do
    echo "$(date +%T) start $E alt" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/critic-r11/engine-alt.sh" "$E" > "$L/readings/critic-r11/$E-alt.log" 2>&1; rc=$?
    else
        $G --timeout 20 -- bash "$L/tools/critic-r11/engine-alt.sh" "$E" > "$L/readings/critic-r11/$E-alt.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $E alt rc=$rc" >> "$LOG"
done
echo "$(date +%T) chain-alt done" >> "$LOG"
