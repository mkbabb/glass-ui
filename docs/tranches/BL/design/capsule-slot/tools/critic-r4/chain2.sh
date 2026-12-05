#!/usr/bin/env bash
# chain2.sh: the round-4 critic's second set, one at a time under the guard, after chain.sh.
# Chromium's headless shell, then one short Playwright WebKit run under the WebKit lock. Each run:
# one browser, a context per cell, each page, context and the browser closed in finally.
# A refused or stopped run is logged and the chain goes on; nothing is retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
P=$L/tools/critic-r4/probe.mjs
R=$L/readings/critic-r4
G=~/.claude/guard/guarded
cd "$L" || exit 1
log() { echo "$1 $(date +%T)" >> "$R/chain.log"; }

log "chromium veil,site,edge start"
$G --timeout 40 -- node "$P" chromium "$R/chromium-veil-site-edge.json" veil,site,edge 390,1440 light,dark > "$R/chromium-veil-site-edge.log" 2>&1
log "chromium veil,site,edge exit $?"

log "chromium grasp centred start"
GRASP_PLACES=centred $G --timeout 10 -- node "$P" chromium "$R/chromium-grasp-centred.json" grasp 1440 light,dark > "$R/chromium-grasp-centred.log" 2>&1
log "chromium grasp centred exit $?"

log "webkit veil queued"
$G --exclusive webkit --timeout 30 -- node "$P" webkit "$R/webkit-veil.json" veil 390,1440 light,dark > "$R/webkit-veil.log" 2>&1
log "webkit veil exit $?"
log "chain2 done"
