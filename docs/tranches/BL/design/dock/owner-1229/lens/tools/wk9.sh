#!/bin/bash
# The simulator's Safari, one hold: a finger from the chosen tab (Board) to Grid, on a strip held to 200 px and on a whole one, in the arm and in 11.5.0 with the warm lane's rows and the patch.
cd "$(dirname "$0")/.."; date
node tools/hand.mjs trees/dist-$1 "/navigation/tabs?narrow=1|dark|Board>Grid" > gates/sim-scroll.log 2>&1
node tools/hand.mjs trees/dist-$2 "/navigation/tabs?narrow=1|light|Board>Grid" "/navigation/tabs|dark|Board>Grid" > gates/sim-1150-scroll.log 2>&1; date
