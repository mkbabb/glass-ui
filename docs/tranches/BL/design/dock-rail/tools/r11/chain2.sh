#!/usr/bin/env bash
# chain2.sh (round 11): every browser read of this round, one guarded run after another: Chromium first,
# then WebKit (each run under the machine's WebKit lock). Each run is one engine script part; one browser
# per probe. A refused or stopped run is logged and not retried. (chain.sh queued WebKit first; it was
# stopped while it waited on the lock, before any browser of it started.)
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
for E in chromium webkit; do
    step "$E" px engine-p.sh x
    step "$E" hold engine-h.sh
    step "$E" prest engine-p.sh rest
    step "$E" frame engine-f.sh
done
echo "$(date +%T) chain2 done" >> "$LOG"
