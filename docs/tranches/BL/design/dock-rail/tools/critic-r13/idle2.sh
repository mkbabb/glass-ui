#!/usr/bin/env bash
# idle2.sh (the round-13 critic): probe-idle.mjs (three reads, the node count after the collection) on the four
# trees, a page's Web Animation alone and then with a CSS loop beside it; then the veil cell with the veil set three
# frames after the fold (C13_VEIL_AFTER=3). Chromium; one guarded run, one browser at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r13/alt
cd "$L/tools/critic-r13" || exit 1
T=cr13-base,cr13-r11,cr13-cure,cr13-alt
echo "$(date +%T) idle2 wa"; C13_CYCLES=12 node probe-idle.mjs "$R/chromium-idle2-wa.json" $T; echo "rc=$?"
echo "$(date +%T) idle2 css"; C13_CSS=1 C13_CYCLES=12 node probe-idle.mjs "$R/chromium-idle2-css.json" $T; echo "rc=$?"
echo "$(date +%T) veil-after"; C13_VEIL_AFTER=3 REPS=2 node probe-c13.mjs chromium "$R/chromium-c13-veil-after3.json" veil cr13-base,cr13-r11,cr13-cure,cr13-alt; echo "rc=$?"
echo "$(date +%T) idle2 done"
