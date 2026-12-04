#!/usr/bin/env bash
# chain-h.sh (round 11): engine-h.sh in WebKit (under the WebKit lock), then in Chromium, each one guarded
# run. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r11/chain.log
echo "$(date +%T) start webkit hold" >> "$LOG"
$G --exclusive webkit --timeout 20 -- bash "$L/tools/r11/engine-h.sh" webkit > "$L/readings/r11/webkit-hold.log" 2>&1
echo "$(date +%T) end webkit hold rc=$?" >> "$LOG"
echo "$(date +%T) start chromium hold" >> "$LOG"
$G --timeout 20 -- bash "$L/tools/r11/engine-h.sh" chromium > "$L/readings/r11/chromium-hold.log" 2>&1
echo "$(date +%T) end chromium hold rc=$?" >> "$LOG"
