#!/bin/bash
# WebKit, one hold: the side dock's ends and its stage, then a finger in the simulator on the last build, over text.
cd "$(dirname "$0")/.."; export ENGINE=webkit DIST=$PWD/trees/dist-$1; date
node tools/stage.mjs light > gates/wk-stage.log 2>&1; { node tools/pan.mjs 402 714 light rail "main .glass-dock.vertical"; node tools/pan.mjs 1440 844 dark nav "main .glass-dock"; node tools/handoff.mjs rail ".glass-dock.vertical.expanded" 1 3; } > gates/wk-pan.log 2>&1
node tools/hand.mjs trees/dist-$1 "/dock/rail?behind=text|light|Regions>Growth" "/dock/nav?behind=text|dark|Text>Page" > gates/sim-hand-3.log 2>&1; date
