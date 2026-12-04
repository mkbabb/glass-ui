#!/usr/bin/env bash
# webkit-final.sh: every Playwright WebKit run on the final cure (trees/r2dist/cure) in one hold of
# the webkit lock. Run as: guarded --exclusive webkit --timeout 40 -- webkit-final.sh
#   1. iso.mjs, a page ink set to a mix: the cure as built, its fill step alone, its thumb step
#      alone, both off
#   2. probe.mjs on the cure: every cell but touch and forced, and right.mjs
#   3. the still cell: the cure's spec on the base (webkit-desktop), the cure (webkit-desktop,
#      webkit-phone)
# Each server stops on exit.
set -uo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
R=$DIR/readings/r2
"$DIR/tools/r2/iso.sh" webkit "$R/w-iso.json" cure asBuilt,channelThumbOff,channelThumbAlone,bothOff
echo "iso rc=$?"
"$DIR/tools/r2/run.sh" webkit "$R/w-cure.json" cure ink,seam,seamfilm,thumbs,vert,range,disabled,right,ctrl,tint "$R/w-right.json"
echo "probe cure rc=$?"
"$DIR/tools/r2/cells.sh" base webkit-desktop
"$DIR/tools/r2/cells.sh" cure webkit-desktop webkit-phone
echo "cells done"
