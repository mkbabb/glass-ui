#!/usr/bin/env bash
# reads-c.sh: round 5's Chromium reads in one guarded browser run: Reduce Motion (tw, twc, ring), motion
# on (tw, twc), and forced colours (fc), light and dark, base and cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L/tools/r5" || exit 1
echo "$(date +%T) chromium queued"
$G --timeout 30 -- bash -c "node probe.mjs chromium $L/readings/r5/chromium-reduced.json light,dark 1 tw,twc,ring && node probe.mjs chromium $L/readings/r5/chromium.json light,dark 0 tw,twc && node probe.mjs chromium $L/readings/r5/chromium-forced.json light,dark 0 fc" 2>&1 | grep -v ARMED | tail -6
echo "$(date +%T) chromium rc=${PIPESTATUS[0]}"
