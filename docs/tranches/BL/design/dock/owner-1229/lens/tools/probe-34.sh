#!/bin/bash
# Chromium, the build as delivered (one block of the sheet moved): the strip that pans and the inks after a drag, in the arm, in 11.5.0 and in 11.5.0 with the warm lane's rows.
cd "$(dirname "$0")/.."; export GPU=1 TT='/navigation/tabs~main .segmented-tabs~.segmented-tabs__port > .segmented-tab'; date
r() { DIST=$PWD/trees/dist-$1 NAME=$2 node tools/scroll.mjs 1440 light; DIST=$PWD/trees/dist-$1 NAME=$2 TOUCH=1 node tools/scroll.mjs 390 dark; DIST=$PWD/trees/dist-$1 NAME=$2 node tools/again.mjs 390 dark "$TT"; }
r r3c arm > gates/last-arm.log 2>&1 & r r3w 1150 > gates/last-1150.log 2>&1; wait; r r3m warm > gates/last-1150-warm.log 2>&1; date
