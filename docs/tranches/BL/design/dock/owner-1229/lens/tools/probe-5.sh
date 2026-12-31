#!/bin/bash
# Chromium, fifth batch: work per frame; side docks at 1 to 13 seats.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-b; date
node tools/side-n.mjs light 320,420,568,720,900 1,2,6,9,13 > gates/side-n.log 2>&1 &
{ node tools/trace.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; node tools/trace.mjs 1440 light nav "main .glass-dock" 0 3; node tools/trace.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2; } > gates/trace.log 2>&1; wait
node tools/side-n.mjs dark 420,720 2,9,13 200 > gates/side-n-200.log 2>&1; date
