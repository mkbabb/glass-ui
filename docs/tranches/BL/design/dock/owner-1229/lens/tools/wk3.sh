#!/bin/bash
# The second WebKit hold: the lens's picture and shape on the cured build and on 11.5.0's, then the finger in the simulator.
cd "$(dirname "$0")/.."; export ENGINE=webkit DIST=$PWD/trees/dist-wk; date
node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2 > gates/wk-look.log 2>&1
node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3 >> gates/wk-look.log 2>&1
{ node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; node tools/shape.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2; } > gates/wk-shape-2.log 2>&1
DIST=$PWD/trees/dist-1150b node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2 > gates/wk-1150-look.log 2>&1; date
node tools/hand.mjs trees/dist-wk "/dock/nav?behind=page|light|Page>Picture;Picture>Text" "/dock/nav?behind=page|dark|Page>Picture" > gates/sim-hand.log 2>&1; date
