#!/usr/bin/env bash
# reads-wk.sh: round 5's WebKit reads in one hold of the WebKit lock: Reduce Motion (tw, twc, ring), then
# motion on (tw, twc), light and dark, base and cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L/tools/r5" || exit 1
echo "$(date +%T) webkit queued"
$G --exclusive webkit --timeout 30 -- bash -c "node probe.mjs webkit $L/readings/r5/webkit-reduced.json light,dark 1 tw,twc,ring && node probe.mjs webkit $L/readings/r5/webkit.json light,dark 0 tw,twc" 2>&1 | grep -v ARMED | tail -6
echo "$(date +%T) webkit rc=${PIPESTATUS[0]}"
