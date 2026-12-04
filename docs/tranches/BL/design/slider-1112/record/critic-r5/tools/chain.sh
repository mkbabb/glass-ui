#!/usr/bin/env bash
# chain.sh: after the WebKit run, under the seat lock, one heavy run at a time: the unit
# readings, the whole suite on the 11.1.2 tree, then the round-4 critic's dock and grab
# probe (unchanged) on both cures in Chromium. Each step under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
G=~/.claude/guard/guarded
cd "$D"
$G --timeout 20 -- record/critic-r5/tools/units.sh
$G --timeout 20 -- record/critic-r5/tools/full.sh "$D/trees/crit5-12" base cure
PROBE=r4d $G --timeout 15 -- record/critic-r5/tools/run.sh chromium "$D/record/critic-r5/c-5r4d.json" c20d,c12d dock,grab
