#!/usr/bin/env bash
# chain.sh: the critic's round-3 browser runs, one at a time. Chromium (headless shell), then
# Playwright WebKit under the machine's WebKit lock. Each run: one browser, a context per cell.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
P=$L/tools/critic-r3/probe.mjs
R=$L/readings/critic-r3
G=~/.claude/guard/guarded
cd "$L" || exit 1
CELLS="${CELLS:-realrule,presstap,restcap,ident,phases,rm,press,keys,pad,leave,stage,twin,veil}"
echo "chromium start $(date +%T)" >> $R/chain.log
$G --timeout 45 -- node "$P" chromium $R/chromium.json "$CELLS" 390,1440 light,dark > $R/chromium.log 2>&1
echo "chromium exit $? $(date +%T)" >> $R/chain.log
WCELLS="${WCELLS:-realrule,presstap,restcap,ident,phases,rm,press,keys,veil}"
echo "webkit queued $(date +%T)" >> $R/chain.log
$G --exclusive webkit --timeout 45 -- node "$P" webkit $R/webkit.json "$WCELLS" 390,1440 light,dark > $R/webkit.log 2>&1
echo "webkit exit $? $(date +%T)" >> $R/chain.log
