#!/bin/bash
# WebKit call 1: the cure, 2287 and 2370, light and dark with Reduce Motion: the witnesses and the readings.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
exec /opt/homebrew/bin/flock $D/build3/seat.lock $D/build3/leg.sh b3-cure cure webkit 2287,2370 webkit,webkit-dark-reduce "a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a|after the keys move|a focus after a clickless touch press|after a clickless, cancel-less|b3"
