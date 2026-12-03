#!/usr/bin/env bash
# chain.sh: the round-4 critic's browser runs, one at a time, each through the guard (WebKit's
# through its webkit lock). Logs to readings/critic-r4/chain.log.
set -u
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
T=$LANE/tools/critic-r4
R=$LANE/readings/critic-r4
G=~/.claude/guard/guarded
cd "$T" || exit 1
log() { echo "$(date +%H:%M:%S) $*" >> "$R/chain.log"; }
log "webkit probe start"
REPS=3 $G --exclusive webkit --timeout 30 -- node probe.mjs webkit "$R/webkit-1.json" chev,rimx,fold,trig cr4-base,cr4-cure >> "$R/chain.log" 2>&1; log "webkit probe rc=$?"
PIXDIR="$R/pix" $G --exclusive webkit --timeout 20 -- node probe-edge.mjs webkit "$R/webkit-edge.json" cr4-cure >> "$R/chain.log" 2>&1; log "webkit edge rc=$?"
RIMX=jj1 REPS=3 $G --timeout 20 -- node probe.mjs chromium "$R/chromium-2.json" rimx,fold cr4-base,cr4-cure >> "$R/chain.log" 2>&1; log "chromium jj1+fold rc=$?"
PIXDIR="$R/pix" $G --timeout 20 -- node probe-edge.mjs chromium "$R/chromium-edge.json" cr4-cure >> "$R/chain.log" 2>&1; log "chromium edge rc=$?"
log "done"
