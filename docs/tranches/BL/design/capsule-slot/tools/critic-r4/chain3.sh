#!/usr/bin/env bash
# chain3.sh: presses, taps, the pointer resting on the capsule, and keys under Reduce Motion
# (FORCE_RM=reduce), Chromium then Playwright WebKit, one at a time under the guard. Each run:
# one browser, a context per cell, each page, context and browser closed in finally.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
P=$L/tools/critic-r4/probe.mjs
R=$L/readings/critic-r4
G=~/.claude/guard/guarded
cd "$L" || exit 1
log() { echo "$1 $(date +%T)" >> "$R/chain.log"; }
log "chromium rm presses start"
FORCE_RM=reduce $G --timeout 20 -- node "$P" chromium "$R/chromium-rm-presses.json" press,presstap,restcap,keys 390,1440 light,dark > "$R/chromium-rm-presses.log" 2>&1
log "chromium rm presses exit $?"
# One WebKit run for the rest: the veil (reduced motion by its own cells) and, under Reduce
# Motion, the presses, the taps and keys. It replaces chain2's queued veil run, which I stopped
# before it started so the Chromium run above would not wait on the WebKit lock.
log "webkit veil + rm presses queued"
FORCE_RM=reduce $G --exclusive webkit --timeout 30 -- node "$P" webkit "$R/webkit-veil-rm-presses.json" veil,press,presstap,keys 390,1440 light,dark > "$R/webkit-veil-rm-presses.log" 2>&1
log "webkit veil + rm presses exit $?"
log "chain3 done"
