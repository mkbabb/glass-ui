#!/usr/bin/env bash
# chain.sh (round 11): every browser read of this round, one guarded run after another: WebKit first
# (each run under the machine's WebKit lock), then Chromium. Each run is one engine script part; one
# browser per probe. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r11/chain.log
step() { # <engine> <label> <script> [part]
    local E="$1" N="$2" S="$3" P="${4:-}"
    echo "$(date +%T) start $E $N" >> "$LOG"
    if [ "$E" = webkit ]; then
        $G --exclusive webkit --timeout 30 -- bash "$L/tools/r11/$S" "$E" $P > "$L/readings/r11/$E-$N.log" 2>&1
    else
        $G --timeout 30 -- bash "$L/tools/r11/$S" "$E" $P > "$L/readings/r11/$E-$N.log" 2>&1
    fi
    echo "$(date +%T) end $E $N rc=$?" >> "$LOG"
}
for E in webkit chromium; do
    step "$E" px engine-p.sh x
    step "$E" prest engine-p.sh rest
    step "$E" frame engine-f.sh
done
echo "$(date +%T) chain done" >> "$LOG"
