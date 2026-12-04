#!/usr/bin/env bash
# chain2.sh (the round-9 critic): after chain.sh. Chromium: the site's 60 ms animation with the reopen
# twelve frames in, so it has ended before the reopen (Chromium draws about every 8 ms here). WebKit:
# playstate.mjs, which calls take a CSS animation off its animation-play-state. One guarded run each,
# WebKit under the machine's WebKit lock; a refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r9; R=$L/readings/critic-r9
G=~/.claude/guard/guarded
LOG=$R/chain.log
cd "$C" || exit 1
echo "$(date +%T) start chromium fin12" >> "$LOG"
$G --timeout 15 -- env RJ_SITE=fin RJ_REFOLD=12 REPS=3 node probe-s.mjs chromium "$R/chromium-site-fin12.json" rj8 cr9-base,cr9-r8,cr9-cure > "$R/chromium-fin12.log" 2>&1
echo "$(date +%T) end chromium fin12 rc=$?" >> "$LOG"
echo "$(date +%T) start webkit playstate" >> "$LOG"
$G --exclusive webkit --timeout 10 -- node playstate.mjs webkit "$R/webkit-playstate.json" > "$R/webkit-playstate.log" 2>&1
echo "$(date +%T) end webkit playstate rc=$?" >> "$LOG"
