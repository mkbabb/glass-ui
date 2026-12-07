#!/usr/bin/env bash
# wk.sh: every WebKit read of the round 3 critic in one hold of the WebKit lock, each run one browser
# closed in finally: the critic's c3 cells; the seat's refused WebKit reads (the ink and Home
# Assistant cells with motion on, the rows and Home Assistant cells under Reduce Motion); and round
# 2's ring cells under Reduce Motion on this base.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
C=$L/critic-r3
cd "$C" || exit 1
R=$C/readings
echo "$(date +%T) c3"
node c3probe.mjs webkit $R/c3-webkit.json light,dark 0
echo "$(date +%T) seat r3 inks,ha"
node seat-r3-probe.mjs webkit $R/seat-r3-webkit.json light,dark 0 inks,ha
echo "$(date +%T) seat r3 rows,ha reduced"
node seat-r3-probe.mjs webkit $R/seat-r3-webkit-reduced.json light,dark 1 rows,ha
echo "$(date +%T) seat r2 rings reduced"
node seat-r2-probe.mjs webkit $R/seat-r2-webkit-reduced.json light,dark 1 0
echo "$(date +%T) done"
