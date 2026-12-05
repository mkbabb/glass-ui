#!/usr/bin/env bash
# write-chain.sh (the round-16 critic): write.sh in Chromium under guarded, then in WebKit under guarded --exclusive
# webkit, one after the other; a refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r16/chain.log
for f in cr14-base cr15-cure cr16-cure cr16-alt; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f" >> "$LOG"; exit 3; }; done
echo "$(date +%T) queue chromium write" >> "$LOG"
$G --timeout 30 -- bash "$L/tools/critic-r16/write.sh" chromium; echo "$(date +%T) chromium write run rc=$?" >> "$LOG"
echo "$(date +%T) queue webkit write" >> "$LOG"
$G --exclusive webkit --timeout 30 -- bash "$L/tools/critic-r16/write.sh" webkit webkit; echo "$(date +%T) webkit write run rc=$?" >> "$LOG"
echo "$(date +%T) write chain done" >> "$LOG"
