#!/usr/bin/env bash
# r4/reads3.sh: Chromium, the Home Assistant cell again with each frame's raw outline colour, light and dark
# (the probe records it since the WebKit run), to read the one frame at alpha 1 at the end of the grow
# light's fade with the site's line in `chromium.json`.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L" || exit 1
echo "$(date +%T) chromium ha"
$G --timeout 10 -- node tools/r4/probe.mjs chromium readings/r4/chromium-ha.json light,dark 0 ha 2>&1 | grep -v ARMED | tail -2
echo "$(date +%T) done"
