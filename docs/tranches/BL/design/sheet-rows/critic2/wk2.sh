#!/usr/bin/env bash
# wk2.sh: the WebKit cells the stopped run did not reach, in one hold of the WebKit lock: the
# cure's hold, side-sheet, rung-write, grab and reverse cells (trees/critic2-dist), then the corrected
# nest cells on base and cure (trees/critic2-dist2).
set -uo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
bash "$C2/run.sh" webkit 47393 w-cure2 hold,sdet,ha,grab,rev cure > "$C2/readings/w-cure2.log" 2>&1; echo "w-cure2 exit $?"
DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/critic2-dist2" bash "$C2/run.sh" webkit 47394 w-nest wheel base,cure > "$C2/readings/w-nest.log" 2>&1; echo "w-nest exit $?"
