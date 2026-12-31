#!/bin/bash
# The closing Chromium batch, on the last build of both trees.
cd "$(dirname "$0")/.."; export GPU=1; date; W=$PWD/trees/dist-d V=$PWD/trees/dist-1150b
{ DIST=$V node tools/seam.mjs /navigation/tabs "main .segmented-tabs" light; DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" light; } > gates/seam.log 2>&1 &
{ DIST=$W node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3; DIST=$W node tools/shape.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2; DIST=$V node tools/shape.mjs 390 dark /navigation/tabs "main .segmented-tabs" 0 2; } > gates/shape-3.log 2>&1; wait
{ DIST=$W node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; DIST=$W node tools/look.mjs nav 1440 dark "main .glass-dock" 0 3; DIST=$W node tools/look.mjs rail 1440 light ".glass-dock.vertical.expanded" 1 3; DIST=$W node tools/look.mjs nav 390 dark ".dock-arms .segmented-tabs" 0 2; DIST=$V node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2; DIST=$V node tools/look.mjs /navigation/tabs 1440 dark "main .segmented-tabs" 0 2; } > gates/look-3.log 2>&1 &
{ DIST=$W node tools/pages.mjs 1440 light "behind=page"; DIST=$W node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-3.log 2>&1; wait; date
