#!/usr/bin/env bash
# chromium.sh: every round 2 Chromium run on the final cure, one at a time. Run as:
#   guarded --timeout 45 -- chromium.sh
#   0. iso.mjs, a page ink set to a mix: the cure as built, its fill step alone, its thumb
#      step alone, both off
#   1. probe.mjs on the built cure (every cell) with right.mjs; on the built base, the seam,
#      seam film, thumbs, right and Control cells
#   2. the still cell: the cure's spec on the base (chromium-desktop), the cure
#      (chromium-desktop, chromium-phone)
set -uo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
R=$DIR/readings/r2
"$DIR/tools/r2/iso.sh" chromium "$R/c-iso.json" cure asBuilt,channelThumbOff,channelThumbAlone,bothOff
echo "iso rc=$?"
"$DIR/tools/r2/run.sh" chromium "$R/c-cure.json" cure ink,seam,seamfilm,thumbs,vert,range,disabled,right,ctrl,tint,touch,forced "$R/c-right.json"
echo "probe cure rc=$?"
"$DIR/tools/r2/run.sh" chromium "$R/c-base.json" base seam,seamfilm,thumbs,right,ctrl
echo "probe base rc=$?"
"$DIR/tools/r2/cells.sh" base chromium-desktop
"$DIR/tools/r2/cells.sh" cure chromium-desktop chromium-phone
echo "cells done"
