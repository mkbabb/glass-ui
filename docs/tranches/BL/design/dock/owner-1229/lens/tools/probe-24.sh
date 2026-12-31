#!/bin/bash
# Chromium: side docks' ends in dark and at 200 % text, the glass over heavy text, work per frame, 11.5.0's pictures, and the side docks with rings and badges.
cd "$(dirname "$0")/.."; export GPU=1; W=$PWD/trees/dist-$1 V=$PWD/trees/dist-1150c; date
{ DIST=$W node tools/ends.mjs light; DIST=$W node tools/ends.mjs dark 200; } > gates/ends.log 2>&1 &
{ for s in light dark; do DIST=$W node tools/behind.mjs $s; done; } > gates/behind.log 2>&1
{ DIST=$V node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2; DIST=$V node tools/look.mjs /navigation/tabs 1440 dark "main .segmented-tabs" 0 2; DIST=$W node tools/look.mjs nav 390 dark ".dock-arms .segmented-tabs" 0 2; } > gates/look-5.log 2>&1; wait
DIST=$W node tools/side-n.mjs light 320,500,690 2,7,13 > gates/side-n-2.log 2>&1 &
{ DIST=$W node tools/trace.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/trace.mjs 1440 light nav "main .glass-dock" 0 3; } > gates/trace-3.log 2>&1; wait; date
