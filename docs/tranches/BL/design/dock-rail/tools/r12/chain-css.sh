#!/usr/bin/env bash
# chain-css.sh (round 12): engine.sh's css part (a page's CSS animation running at the fold, through a
# reopen two frames in), painted then frame, WebKit then Chromium, after chain.sh; logged to the same
# chain.log. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r12/chain.log
step() { # <engine> <read> <part>
    local E="$1" RD="$2" P="$3" rc
    echo "$(date +%T) start $E $RD $P" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 20 -- bash "$L/tools/r12/engine.sh" "$E" "$RD" "$P" > "$L/readings/r12/$E-$RD-$P.log" 2>&1; rc=$?
    else
        $G --timeout 20 -- bash "$L/tools/r12/engine.sh" "$E" "$RD" "$P" > "$L/readings/r12/$E-$RD-$P.log" 2>&1; rc=$?
    fi
    echo "$(date +%T) end $E $RD $P rc=$rc" >> "$LOG"
}
for RD in painted frame; do
    for E in webkit chromium; do step "$E" "$RD" css; done
done
echo "$(date +%T) chain-css done" >> "$LOG"
