#!/bin/bash
# WebKit call 2: the base src with the cure's tests in 2287 and 2370; the row-2 plants in
# 2287; v11.3.1's keyboard readings in 2287 and 2370.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
W="a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a hover|after a clickless, cancel-less|a focus after a clickless touch press|b4"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-base base webkit 2287 webkit "$W"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/plants.sh webkit 2287 webkit p2e-hand-off-back p2c-drop-reads-as-leave
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-1131 v1131 webkit 2287,2370 webkit "b4a"
/opt/homebrew/bin/flock $D/build4/seat.lock $D/build4/leg.sh b4-base base webkit 2370 webkit "where (one key|two keys|a press) glided it|after Escape a hover|b4"
