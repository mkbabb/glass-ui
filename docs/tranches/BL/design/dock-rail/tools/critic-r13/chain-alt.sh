#!/usr/bin/env bash
# chain-alt.sh (the round-13 critic): the reading for B1 (engine-alt.sh), one guarded run after another, WebKit
# first under the machine's WebKit lock, then Chromium; a refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r13/chain.log
mkdir -p $L/readings/critic-r13/alt
step() {
    local E="$1" P="$2" rc
    echo "$(date +%T) start alt $E $P" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/critic-r13/engine-alt.sh" "$E" "$P" > "$L/readings/critic-r13/alt/$E-$P.log" 2>&1; rc=$?
    else
        $G --timeout 30 -- bash "$L/tools/critic-r13/engine-alt.sh" "$E" "$P" > "$L/readings/critic-r13/alt/$E-$P.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end alt $E $P rc=$rc" >> "$LOG"
}
until grep -q 'chain done' "$LOG"; do sleep 5; done
step chromium idle
for part in leak fade veil; do for E in webkit chromium; do step "$E" "$part"; done; done
echo "$(date +%T) chain-alt done" >> "$LOG"
