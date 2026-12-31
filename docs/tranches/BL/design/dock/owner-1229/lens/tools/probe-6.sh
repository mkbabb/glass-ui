#!/bin/bash
# Chromium, sixth batch: the side docks' lens, and what the first batches read before it was cured.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-c; date
{ PAGES=rail node tools/own.mjs 1440 light; PAGES=rail,capsule node tools/own.mjs 390 dark; } > gates/own-2.log 2>&1 &
{ node tools/shape.mjs 1440 light rail ".glass-dock.vertical.expanded" 1 3; node tools/shape.mjs 1440 dark nav ".dock-arms .segmented-tabs" 0 2; node tools/shape.mjs 390 light nav ".dock-arms .segmented-tabs" 0 2; } > gates/shape-2.log 2>&1; wait
{ node tools/look.mjs rail 1440 light ".glass-dock.vertical.expanded" 1 3; node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3; } > gates/look-2.log 2>&1 &
{ node tools/pages.mjs 1440 dark "behind=page"; node tools/pages.mjs 390 light "behind=page"; } > gates/pages-2.log 2>&1; wait
node tools/gaps.mjs 1440 light rtl > gates/gaps-3.log 2>&1 &
{ node tools/side.mjs light nav,rail 320,420,568,720,900; node tools/side.mjs dark nav 420,568 200; } > gates/side-2.log 2>&1; wait
DIST=$PWD/trees/dist-1150b node tools/side.mjs light rail 320,420,568,720 > gates/1150-side-after.log 2>&1
DIST=$PWD/trees/dist-1150b node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2 > gates/1150-look-2.log 2>&1
{ QUIET=1 node tools/trace.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; QUIET=1 node tools/trace.mjs 1440 light nav "main .glass-dock" 0 3; } > gates/trace-2.log 2>&1; date
