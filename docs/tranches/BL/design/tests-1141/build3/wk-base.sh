#!/bin/bash
# WebKit call 2: the base src with the cure's tests, 2287 and 2370, light and dark with
# Reduce Motion; then row 4's phone cells on e107a8169's Select files and on the cure.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
/opt/homebrew/bin/flock $D/build3/seat.lock bash -c "
$D/build3/leg.sh b3-base base webkit 2287,2370 webkit,webkit-dark-reduce 'a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a|after the keys move|a focus after a clickless touch press|after a clickless, cancel-less|b3'
$D/build3/r4leg.sh b3-r4red r4red webkit-phone 2287,2370
$D/build3/r4leg.sh b3-cure r4cure webkit-phone 2287,2370
"
