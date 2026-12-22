#!/bin/bash
# WebKit call 1: the cure in 2287 (light, and dark with Reduce Motion), the round-3 landing
# (plant p3g) in 2287, and the cure in 2370: the witnesses and the readings.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a hover|after a clickless, cancel-less|a focus after a clickless touch press|b4"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-cure cure webkit 2287 webkit,webkit-dark-reduce "$W"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/plants.sh webkit 2287 webkit,webkit-dark-reduce p3g-no-land-rest
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-cure cure webkit 2370 webkit "$W"
