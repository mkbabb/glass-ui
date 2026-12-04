#!/usr/bin/env bash
# webkit.sh: the round 2 Playwright WebKit probe readings in one hold of the webkit lock. Run as:
#   guarded --exclusive webkit --timeout 30 -- webkit.sh
set -uo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
R=$DIR/readings/r2
"$DIR/tools/r2/run.sh" webkit "$R/w-cure.json" cure ink,seam,seamfilm,thumbs,vert,range,disabled,right,ctrl,tint "$R/w-right.json"
echo "cure rc=$?"
"$DIR/tools/r2/run.sh" webkit "$R/w-base.json" base seam,seamfilm,thumbs,right,ctrl
echo "base rc=$?"
