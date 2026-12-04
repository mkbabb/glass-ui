#!/usr/bin/env bash
# chain3.sh (round 11): after chain2.sh, Chromium's late-reopen hold cell (engine-h.sh chromium late, which
# chain2.sh ran in WebKit only), then the whole suite and both type-checks on the cure (tools/suites.sh,
# vitest at two workers, not a browser run), one guarded run after the other. A refused or stopped run is
# logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r11/chain.log
echo "$(date +%T) start chromium hold-late" >> "$LOG"
$G --timeout 15 -- bash "$L/tools/r11/engine-h.sh" chromium late > "$L/readings/r11/chromium-hold-late.log" 2>&1
echo "$(date +%T) end chromium hold-late rc=$?" >> "$LOG"
echo "$(date +%T) start suite r11-cure" >> "$LOG"
$G --timeout 30 -- bash "$L/tools/suites.sh" "$L/trees/b11-cure" r11-cure > "$L/readings/r11/suites-r11-cure.log" 2>&1
echo "$(date +%T) end suite r11-cure rc=$?" >> "$LOG"
