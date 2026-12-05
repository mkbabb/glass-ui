#!/usr/bin/env bash
# chain.sh: the round-4 critic's later runs, one at a time, each under the guard. Chromium's
# headless shell first, then Playwright WebKit under the machine's WebKit lock. Each run: one
# browser, a context per cell, every page, context and the browser closed in finally (probe.mjs).
# A refused or stopped run is logged and the chain goes on; nothing is retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
P=$L/tools/critic-r4/probe.mjs
R=$L/readings/critic-r4
G=~/.claude/guard/guarded
cd "$L" || exit 1
log() { echo "$1 $(date +%T)" >> "$R/chain.log"; }

# 1. Where a press on the run's slider lands, capsule against no capsule and the base.
log "chromium graspdiag start"
$G --timeout 15 -- node "$P" chromium "$R/chromium-graspdiag.json" graspdiag 390,1440 light > "$R/chromium-graspdiag.log" 2>&1
log "chromium graspdiag exit $?"

# 2. The identity witness against a tree where one capsule rule leaks onto every dock.
log "build critic-r4f start"
test -d "$L/trees/critic-r4f/.git" && $G --light --timeout 10 -- bash "$L/tools/critic-r4/build.sh" "$L/trees/critic-r4f" > "$R/build-critic-r4f.log" 2>&1
log "build critic-r4f exit $?"
log "chromium ident falsifier start"
TREE=critic-r4f $G --timeout 15 -- node "$P" chromium "$R/chromium-ident-falsifier.json" ident 1440 light > "$R/chromium-ident-falsifier.log" 2>&1
log "chromium ident falsifier exit $?"

# 3. The four phases with a host's own gap: 1rem and 0.
log "chromium phases gap16 start"
EXTRA_CSS='.glass-dock{--dock-capsule-gap:1rem}' PHASES_G=16 $G --timeout 15 -- node "$P" chromium "$R/chromium-phases-gap16.json" phases 390,1440 light > "$R/chromium-phases-gap16.log" 2>&1
log "chromium phases gap16 exit $?"
log "chromium phases gap0 start"
EXTRA_CSS='.glass-dock{--dock-capsule-gap:0px}' PHASES_G=0 $G --timeout 15 -- node "$P" chromium "$R/chromium-phases-gap0.json" phases 1440 light > "$R/chromium-phases-gap0.log" 2>&1
log "chromium phases gap0 exit $?"

# 4. Playwright WebKit: identity, the phases on the held clock, Reduce Motion, presses, keys, stage.
log "webkit queued"
PHASES_HELD=1 $G --exclusive webkit --timeout 45 -- node "$P" webkit "$R/webkit.json" ident,phases,rm,press,presstap,keys,stage 390,1440 light,dark > "$R/webkit.log" 2>&1
log "webkit exit $?"
log "chain done"
