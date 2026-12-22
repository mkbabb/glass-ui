#!/bin/bash
# WebKit call 1: 2287 on the cure and on the base src, light; the critic's cells and the witnesses.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
G="c3 r|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|after Escape a|after the keys move"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-cure cure1 webkit 2287 webkit "$G"
/opt/homebrew/bin/flock $D/critic3/seat.lock $D/critic3/leg.sh c3-base base1 webkit 2287 webkit "$G"
