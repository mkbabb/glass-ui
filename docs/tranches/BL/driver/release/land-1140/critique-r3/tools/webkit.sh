#!/usr/bin/env bash
# webkit.sh: the critic's round 3 in Playwright WebKit, as one run under
# `guarded --exclusive webkit`: the clip matrix on the head and cure2, the deep cuts, the
# Shift+Tab cells on the head, then BM-5's own cells on cure2.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; R=$L/critique-r3/readings
cd "$L/critique-r3/tools" || exit 2
echo "$(date +%H:%M:%S) start"
node clip.mjs webkit head,cure2 > "$R/clip-webkit.log" 2>&1; echo "clip rc=$?"
DEEP=1 ONLY=slidercut-clip-peek,slidercut-clip-peek-side node clip.mjs webkit head,cure2 > "$R/clip-deep-webkit.log" 2>&1; echo "deep rc=$?"
node shifttab.mjs webkit head > "$R/shifttab-webkit.log" 2>&1; echo "shifttab rc=$?"
"$L/critique-r3/tools/bm5-cells.sh" webkit
echo "$(date +%H:%M:%S) end"
