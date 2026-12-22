#!/bin/bash
# WebKit call 4, the final gate: the final cure.patch (row 2's comment corrected) on
# release/11.4.0's newest head, the witnesses in 2287 and 2370, light.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a hover|after a clickless, cancel-less|a focus after a clickless touch press"
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-gate2 gate2 webkit 2287,2370 webkit "$W"
