#!/bin/bash
# WebKit, one hold: a strip that pans, in both trees, and a dock whose run scrolls; then a finger in the simulator's Safari on a strip that pans and one that does not, in both trees.
cd "$(dirname "$0")/.."; export ENGINE=webkit; A=$PWD/trees/dist-$1 V=$PWD/trees/dist-$2; date
{ DIST=$A node tools/scroll.mjs 1440 light; DIST=$A node tools/scroll.mjs 1440 dark rtl; } > gates/wk-scroll.log 2>&1 & { DIST=$V NAME=1150 node tools/scroll.mjs 1440 light; DIST=$V NAME=1150 node tools/again.mjs 1440 light '/navigation/tabs~main .segmented-tabs~.segmented-tabs__port > .segmented-tab'; } > gates/wk-1150-scroll.log 2>&1; wait
{ DIST=$A node tools/pan.mjs 402 714 light rail "main .glass-dock.vertical"; DIST=$A node tools/again.mjs 1440 light 'nav~.dock-arms .segmented-tabs~.segmented-tabs__port > .segmented-tab' 'nav~main .glass-dock~.dock-run [data-glass-dock-seat]'; } > gates/wk-again.log 2>&1
node tools/hand.mjs $V "/navigation/tabs?narrow=1|light|List>Board" "/navigation/tabs|dark|Grid>Board" > gates/sim-1150.log 2>&1
node tools/hand.mjs $A "/navigation/tabs?narrow=1|light|List>Board" "/dock/nav?behind=text|dark|Text>Page" > gates/sim-hand-4.log 2>&1; date
