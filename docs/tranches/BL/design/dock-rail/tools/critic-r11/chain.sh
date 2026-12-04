#!/usr/bin/env bash
# chain.sh (the round-11 critic): every browser read of mine, one guarded run after another, Chromium then
# WebKit (WebKit under the machine's WebKit lock). One browser per probe. A refused or stopped run is logged
# and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r11/chain.log
step() { # <engine> <part>
    local E="$1" P="$2" rc
    echo "$(date +%T) start $E $P" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 40 -- bash "$L/tools/critic-r11/engine.sh" "$E" "$P" > "$L/readings/critic-r11/$E-$P.log" 2>&1; rc=$?
    else
        $G --timeout 30 -- bash "$L/tools/critic-r11/engine.sh" "$E" "$P" > "$L/readings/critic-r11/$E-$P.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $E $P rc=$rc" >> "$LOG"
}
for E in ${ENGINES:-chromium webkit}; do
    for P in x hold rest; do step "$E" "$P"; done
done
echo "$(date +%T) chain done" >> "$LOG"
