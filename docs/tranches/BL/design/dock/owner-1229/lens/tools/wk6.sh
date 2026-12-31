#!/bin/bash
# WebKit, one hold: the cured lens in Playwright WebKit, then a finger in the iOS 26.5 simulator's Safari on a strip and on a dock.
cd "$(dirname "$0")/.."; export ENGINE=webkit; W=$PWD/trees/dist-$1 V=$PWD/trees/dist-1150c; date
{ DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" light; DIST=$V node tools/seam.mjs /navigation/tabs "main .segmented-tabs" light; } > gates/wk-seam.log 2>&1
{ DIST=$W node tools/look.mjs nav 1440 light "main .glass-dock" 0 3; DIST=$W node tools/look.mjs nav 1440 dark ".dock-arms .segmented-tabs" 0 2; } > gates/wk-look.log 2>&1
{ DIST=$W node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3; } > gates/wk-shape-4.log 2>&1
{ DIST=$W node tools/handoff.mjs nav "main .glass-dock" 0 2; DIST=$W node tools/handoff.mjs rail ".glass-dock.vertical.expanded" 1 3; } > gates/wk-handoff-2.log 2>&1
{ DIST=$W node tools/behind.mjs light; } > gates/wk-behind.log 2>&1; date
node tools/hand.mjs trees/dist-$1 "/dock/nav?behind=page|light|Page>Picture" "/dock/rail?behind=page|dark|$DOCKSTEP" > gates/sim-hand-2.log 2>&1; date
