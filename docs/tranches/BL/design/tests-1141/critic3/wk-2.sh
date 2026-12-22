#!/bin/bash
# WebKit call 2: the land-rest plant and a repeat of the glide cells in 2287; the cure in 2287
# dark with Reduce Motion; the cure and the base src in 2370, light.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
G="c3 r|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a|after the keys move"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-land land1 webkit 2287 webkit "c3 r3|a capture keeps a scrolled run|a resize keeps a run|a run keeps its"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-cure cure1r webkit 2287 webkit "c3 r3 key1|c3 r3 press"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-cure cure2 webkit 2287 webkit-dark-reduce "$G"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-land land2 webkit 2287 webkit-dark-reduce "c3 r3"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-cure cure3 webkit 2370 webkit "$G"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-base base3 webkit 2370 webkit "$G"
