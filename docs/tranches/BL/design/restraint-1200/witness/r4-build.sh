#!/bin/bash
# r4-build.sh: the witness page over round 3's tree and this round's
set -e
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness; T=$W/../trees/t; test -d $T/.git; cd $W
[ "$1" = r4 ] || { git -C $T checkout -q --detach fc829fb; node build.mjs $T r3; git -C $T checkout -q work; }
node build.mjs $T r4
