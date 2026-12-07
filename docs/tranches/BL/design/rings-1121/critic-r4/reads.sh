#!/usr/bin/env bash
# reads.sh: the round 4 critic's browser reads, one after another so no two overlap. Chromium first
# (motion on, Reduce Motion, then the second page's cells), then WebKit in one hold of the WebKit lock.
# The first chain (WebKit first) was stopped at 07:43 while it waited for the lock, before it was admitted.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L/critic-r4" || exit 1
echo "$(date +%T) chromium"
$G --timeout 30 -- bash -c "node probe.mjs chromium readings/chromium.json light,dark 0 dlg,txt,tw,twc && node probe.mjs chromium readings/chromium-reduced.json light,dark 1 tw,twc && SUF=b node probe.mjs chromium readings/chromium-2.json light,dark 0 dlg2,fc" 2>&1 | grep -v ARMED | tail -6
echo "$(date +%T) chromium rc=${PIPESTATUS[0]}"
echo "$(date +%T) webkit queued"
$G --exclusive webkit --timeout 30 -- bash -c "node probe.mjs webkit readings/webkit.json light,dark 0 dlg,txt,tw && node probe.mjs webkit readings/webkit-reduced.json light,dark 1 tw && SUF=b node probe.mjs webkit readings/webkit-2.json light,dark 0 dlg2" 2>&1 | grep -v ARMED | tail -6
echo "$(date +%T) webkit rc=${PIPESTATUS[0]}"
