#!/bin/bash
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-a; date
node tools/pages.mjs 1440 light "behind=page" > gates/pages-a.log 2>&1 &
{ node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; node tools/look.mjs nav 1440 dark "main .glass-dock" 2 0; node tools/look.mjs rail 1440 light "main .glass-dock" 1 3; } > gates/look-a.log 2>&1; wait
DIST=$PWD/../liquid/trees/arm/demo-dist node tools/side.mjs dark nav,rail 420,568,720 > gates/side-before.log 2>&1 && mv shots/side-chromium-dark-100.png shots/side-before.png &
DIST=$PWD/trees/dist-a node tools/side.mjs light nav,rail 420,568,720 > gates/side-a.log 2>&1
wait; node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2 > gates/shape-a.log 2>&1; date
