#!/usr/bin/env bash
# r4/reads2.sh: the rest of round 4's reads, after reads.sh's Chromium step. Chromium: round 1's ring cell
# (every focusable atom's ring against four grounds, DarkModeToggle and the pager dot included) on this
# base (fb4c2e290) and this cure, light and dark. Then WebKit in one hold of the WebKit lock: the round 4
# cells, Home Assistant's tiles under Reduce Motion with the `:host` pair, and the ring cell, light and
# dark. One guarded run at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L" || exit 1
R=readings/r4
echo "$(date +%T) chromium rings"
$G --timeout 25 -- bash -c "cd '$L' && node tools/probe.mjs chromium $R/r1rings-chromium-light.json base,cure rings light && node tools/probe.mjs chromium $R/r1rings-chromium-dark.json base,cure rings dark" 2>&1 | grep -v ARMED | tail -3
echo "$(date +%T) webkit"
$G --exclusive webkit --timeout 40 -- bash -c "cd '$L' && node tools/r4/probe.mjs webkit $R/webkit.json light,dark 0 q,ha && R3_PAIR=1 node tools/r3/probe.mjs webkit $R/webkit-reduced-pair.json light,dark 1 ha && node tools/probe.mjs webkit $R/r1rings-webkit-light.json base,cure rings light && node tools/probe.mjs webkit $R/r1rings-webkit-dark.json base,cure rings dark" 2>&1 | grep -v ARMED | tail -4
echo "$(date +%T) done"
