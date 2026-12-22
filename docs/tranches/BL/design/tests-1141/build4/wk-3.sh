#!/bin/bash
# WebKit call 3, the gate: cure.patch on release/11.4.0's newest head. The witnesses in 2287
# and 2370, light and dark with Reduce Motion, and row 4's phone cells.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a hover|after a clickless, cancel-less|a focus after a clickless touch press"
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-gate gate webkit 2287,2370 webkit,webkit-dark-reduce "$W"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/r4leg.sh b4-gate r4gate webkit-phone 2287,2370
