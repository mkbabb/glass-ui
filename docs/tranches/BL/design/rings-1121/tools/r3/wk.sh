#!/usr/bin/env bash
# r3/wk.sh: every WebKit read of round 3 in one hold of the WebKit lock: the round 3 cells, then
# round 2's ring reads (motion on, light and dark). Each run is one browser, closed in finally.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
cd "$L"
echo "$(date +%T) r3 cells"
node tools/r3/probe.mjs webkit readings/r3/webkit.json light,dark 0
echo "$(date +%T) r2 rings"
node tools/r2/probe.mjs webkit readings/r3/r2rings-webkit.json light,dark 0 0
echo "$(date +%T) done"
