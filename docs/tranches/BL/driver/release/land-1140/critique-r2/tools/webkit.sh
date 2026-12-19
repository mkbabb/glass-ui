#!/usr/bin/env bash
# webkit.sh: the critic's round 2 WebKit readings in one run (under guarded --exclusive webkit):
# the reduced fade's clock, the readout where the screen cuts the slider, the landing's BM-5
# cells and the row cases on the trial. Each probe opens one browser and closes it in finally.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/critique-r2/tools; R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/critique-r2/readings
cd "$C" || exit 2
node fade.mjs webkit cur,r1src > "$R/fade-webkit.log" 2>&1; echo "fade rc=$?"
node readout.mjs webkit cur,r1src,trial > "$R/readout-webkit.log" 2>&1; echo "readout rc=$?"
node readout.mjs webkit cur,trial rows > "$R/readout-rows-webkit.log" 2>&1; echo "rows rc=$?"
cd "$C/bm5" || exit 2
node probe-land.mjs webkit --states cur,trial --cells ends,narrow,boxless --out ../../readings/bm5-land-webkit.json > "$R/bm5-land-webkit.log" 2>&1; echo "probe-land rc=$?"
