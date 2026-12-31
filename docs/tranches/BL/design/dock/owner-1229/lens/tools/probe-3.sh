#!/bin/bash
# Chromium, third batch: side docks at every height, right to left, large text, flat glass.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-b; date
{ node tools/side.mjs light nav,rail 320,420,568,720,900; node tools/side.mjs dark nav,rail 420,568 200; } > gates/side.log 2>&1 &
{ node tools/flat.mjs light; node tools/flat.mjs dark; } > gates/flat.log 2>&1; wait
{ node tools/gaps.mjs 1440 light rtl; node tools/gaps.mjs 1440 dark ltr 200; } > gates/gaps-2.log 2>&1 &
{ node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3; node tools/look.mjs rail 1440 light ".glass-dock.vertical.expanded" 1 3; node tools/look.mjs nav 390 dark ".dock-arms .segmented-tabs" 0 2; } > gates/look.log 2>&1; wait; date
