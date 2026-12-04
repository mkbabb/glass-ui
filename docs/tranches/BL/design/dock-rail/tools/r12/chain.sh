#!/usr/bin/env bash
# chain.sh (round 12): every browser read of this round, one guarded run after another, each part WebKit
# first (under the machine's WebKit lock, so it queues early), then Chromium; one browser per probe. A
# refused or stopped run is logged and not retried. (A first run, 10:37 to 10:46, read the cure before
# its CSS-animation line; it was stopped after four steps and its readings kept in readings/r12/s1-only/.)
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r12/chain.log
step() { # <engine> <read> <part>
    local E="$1" RD="$2" P="$3" rc
    echo "$(date +%T) start $E $RD $P" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/r12/engine.sh" "$E" "$RD" "$P" > "$L/readings/r12/$E-$RD-$P.log" 2>&1; rc=$?
    else
        $G --timeout 30 -- bash "$L/tools/r12/engine.sh" "$E" "$RD" "$P" > "$L/readings/r12/$E-$RD-$P.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $E $RD $P rc=$rc" >> "$LOG"
}
for part in "painted hold" "painted rest" "frame hold" "painted x" "frame rest" "frame x"; do
    for E in webkit chromium; do step "$E" $part; done
done
echo "$(date +%T) chain done" >> "$LOG"
