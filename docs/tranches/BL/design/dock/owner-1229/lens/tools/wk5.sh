#!/bin/bash
# The closing WebKit hold, on the last build of both trees.
cd "$(dirname "$0")/.."; export ENGINE=webkit; date; W=$PWD/trees/dist-wk V=$PWD/trees/dist-1150b
{ DIST=$V node tools/seam.mjs /navigation/tabs "main .segmented-tabs" light; DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" light; DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" dark; } > gates/wk-seam.log 2>&1
{ DIST=$W node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3; DIST=$V node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2; } > gates/wk-look.log 2>&1
{ DIST=$W node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/shape.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2; DIST=$V node tools/shape.mjs 1440 light /navigation/tabs "main .segmented-tabs" 0 2; } > gates/wk-shape-2.log 2>&1; date
node tools/hand.mjs trees/dist-wk "/dock/nav?behind=page|light|Page>Picture;Picture>Text" "/dock/nav?behind=page|dark|Page>Picture" > gates/sim-hand.log 2>&1; date
