#!/bin/bash
# WebKit's one hold: Playwright WebKit on the lens, gaps and side docks, then a finger in the iOS 26.5 simulator's Safari.
cd "$(dirname "$0")/.."; export ENGINE=webkit DIST=$PWD/trees/dist-wk; date
{ node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3; } > gates/wk-shape.log 2>&1
PAGES=nav,/navigation/tabs node tools/gaps.mjs 390 light > gates/wk-gaps.log 2>&1
node tools/side.mjs light nav 420,568 > gates/wk-side.log 2>&1
node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2 > gates/wk-look.log 2>&1; date
node tools/hand.mjs trees/dist-wk "/dock/nav?behind=page|light|Page>Picture;Picture>Text" "/dock/nav?behind=page|dark|Page>Picture" > gates/sim-hand.log 2>&1; date
