#!/bin/bash
# WebKit call 3: each plant alone in 2287 (the webkit project); then the gate tree, the
# cure re-applied on release/11.4.0's newest head: the witnesses in 2287 and 2370, light
# and dark with Reduce Motion, and row 4's phone cells; then the two-resize readings on
# the base src (with the final form of the scroll cells) and the cure.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
/opt/homebrew/bin/flock $D/build3/seat.lock bash -c "
$D/build3/plants.sh webkit 2287 webkit p2a-visible-not-keyed p2b-no-stop-reread p2c-drop-reads-as-leave p2d-no-hand-off p3a-half-pixel p3b-end-first-seat p3c-current-seat-watch p3d-own-scroll-is-travel p3e-hidden-seat-kept p3f-no-resnap
$D/build3/leg.sh b3-gate gate webkit 2287,2370 webkit,webkit-dark-reduce 'a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a|after the keys move|a focus after a clickless touch press|after a clickless, cancel-less'
$D/build3/r4leg.sh b3-gate r4gate webkit-phone 2287,2370
$D/build3/leg.sh b3-base base2 webkit 2287,2370 webkit,webkit-dark-reduce 'a capture keeps a scrolled run|a resize keeps a run|a run keeps its|b3l'
$D/build3/leg.sh b3-cure cure-b3l webkit 2287 webkit 'b3l'
"
