#!/usr/bin/env bash
# chain.sh: round 4's browser runs, one at a time. Chromium (headless shell), then two short
# Playwright WebKit runs under the machine's WebKit lock. Each run: one browser, a context per
# cell, every page, context and the browser closed in finally (probe.mjs). A refused or stopped
# run is logged and the chain goes on to the next; nothing is retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
P=$L/tools/probe.mjs
R=$L/readings/r4
G=~/.claude/guard/guarded
cd "$L" || exit 1
CCELLS="${CCELLS:-ident,phases,rm,veil,site,realrule,press,presstap,restcap,keys,pad,leave,stage,twin,grp}"
echo "chromium start $(date +%T)" >> $R/chain.log
$G --timeout 60 -- node "$P" chromium $R/chromium.json "$CCELLS" 390,1440 light,dark > $R/chromium.log 2>&1
echo "chromium exit $? $(date +%T)" >> $R/chain.log
echo "webkit A queued $(date +%T)" >> $R/chain.log
$G --exclusive webkit --timeout 45 -- node "$P" webkit $R/webkit-a.json "veil,rm,site" 390,1440 light,dark > $R/webkit-a.log 2>&1
echo "webkit A exit $? $(date +%T)" >> $R/chain.log
echo "webkit B queued $(date +%T)" >> $R/chain.log
PHASES_HELD=1 $G --exclusive webkit --timeout 45 -- node "$P" webkit $R/webkit-b.json "ident,phases,realrule,press,presstap,restcap,keys,stage" 390,1440 light,dark > $R/webkit-b.log 2>&1
echo "webkit B exit $? $(date +%T)" >> $R/chain.log
# The site cell's per-plate shadow host again, both engines: the first reads above took a plate
# stood down by `visibility` (GM-12's fade since its round 14) as one that paints its shadow.
echo "site plateshadow chromium start $(date +%T)" >> $R/chain.log
SITE_HOSTS=plateshadow $G --timeout 20 -- node "$P" chromium $R/chromium-plateshadow.json site 390,1440 light,dark > $R/chromium-plateshadow.log 2>&1
echo "site plateshadow chromium exit $? $(date +%T)" >> $R/chain.log
SITE_HOSTS=plateshadow $G --exclusive webkit --timeout 20 -- node "$P" webkit $R/webkit-plateshadow.json site 390,1440 light,dark > $R/webkit-plateshadow.log 2>&1
echo "site plateshadow webkit exit $? $(date +%T)" >> $R/chain.log
# The veil cell on the centred dock, Chromium: where the capsule's open plate lies outside the
# folded dock's box, so its glass fades in rather than being held.
echo "veil centred chromium start $(date +%T)" >> $R/chain.log
VEIL_PLACE=centred $G --timeout 20 -- node "$P" chromium $R/chromium-veil-centred.json veil 390,1440 light,dark > $R/chromium-veil-centred.log 2>&1
echo "veil centred chromium exit $? $(date +%T)" >> $R/chain.log
echo "chain done $(date +%T)" >> $R/chain.log
