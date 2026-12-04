#!/usr/bin/env bash
# chain2.sh (the round-10 critic): engine2.sh in Chromium, then in WebKit under the WebKit lock, each one
# guarded run. A refused or stopped run is logged, not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r10/chain.log
echo "$(date +%T) start chromium lead" >> "$LOG"
$G --timeout 20 -- bash $L/tools/critic-r10/engine2.sh chromium > "$L/readings/critic-r10/chromium-2.log" 2>&1
echo "$(date +%T) end chromium lead rc=$?" >> "$LOG"
echo "$(date +%T) start webkit lead" >> "$LOG"
$G --exclusive webkit --timeout 20 -- bash $L/tools/critic-r10/engine2.sh webkit > "$L/readings/critic-r10/webkit-2.log" 2>&1
echo "$(date +%T) end webkit lead rc=$?" >> "$LOG"
