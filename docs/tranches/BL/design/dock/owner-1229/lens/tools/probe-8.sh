#!/bin/bash
# Chromium, the last build: side docks held open at 1 to 13 seats with a ring and a badge; work per frame; the pictures; every page.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-c; date
node tools/side-n.mjs light 320,420,568 1,2,6,9,13 > gates/side-n.log 2>&1 &
node tools/side-n.mjs dark 720,900 1,2,6,9,13 > gates/side-n-dark.log 2>&1; wait
node tools/side-n.mjs dark 420,720 2,9,13 200 > gates/side-n-200.log 2>&1 &
{ node tools/trace.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; node tools/trace.mjs 1440 light nav "main .glass-dock" 0 3; } > gates/trace.log 2>&1; wait
{ node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3; node tools/look.mjs rail 1440 light ".glass-dock.vertical.expanded" 1 3; DIST=$PWD/trees/dist-1150b node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2; } > gates/look-3.log 2>&1 &
{ node tools/pages.mjs 1440 light "behind=page"; node tools/pages.mjs 390 dark "behind=page"; node tools/side.mjs light nav,rail 320,420,568,720; } > gates/pages-3.log 2>&1; wait; date
