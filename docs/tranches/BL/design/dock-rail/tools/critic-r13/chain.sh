#!/usr/bin/env bash
# chain.sh (the round-13 critic): every browser read of this critic, one guarded run after another, each part
# WebKit first (under the machine's WebKit lock, so it queues early), then Chromium; one browser per probe. A
# refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r13/chain.log
step() { # <engine> <part>
    local E="$1" P="$2" rc
    echo "$(date +%T) start $E $P" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/critic-r13/engine.sh" "$E" "$P" > "$L/readings/critic-r13/$E-$P.log" 2>&1; rc=$?
    else
        $G --timeout 30 -- bash "$L/tools/critic-r13/engine.sh" "$E" "$P" > "$L/readings/critic-r13/$E-$P.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $E $P rc=$rc" >> "$LOG"
}
for part in ${PARTS:-attack leak hold rest}; do
    for E in webkit chromium; do step "$E" "$part"; done
done
echo "$(date +%T) chain done" >> "$LOG"
