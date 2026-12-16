#!/usr/bin/env bash
# probes-webkit.sh: the real-time cells in Playwright's WebKit, one browser per run, run in
# turn: every cell in light with and without Reduce Motion; the motion cells in dark; the
# stream cells four times more on the lane without Reduce Motion. Run through the guard:
#   guarded --exclusive webkit --cpu-cores 0 --timeout 45 -- bash probes-webkit.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/tools/witness || exit 2
R=../../readings
node probe.mjs webkit --states stack,cure2 --out $R/r3-probe-webkit.json > $R/r3-probe-webkit.log 2>&1; echo "all rc=$?"
node probe.mjs webkit --states stack,cure2 --cells set,stream20,display,uneven --themes dark --out $R/r3-probe-webkit-dark.json > $R/r3-probe-webkit-dark.log 2>&1; echo "dark rc=$?"
node probe.mjs webkit --states cure2 --cells stream20,display,uneven --repeat 4 --motion no --out $R/r3-probe-webkit-repeat.json > $R/r3-probe-webkit-repeat.log 2>&1; echo "repeat rc=$?"
