#!/bin/bash
# Chromium, the 11.5.0 trees: the published side dock and strip as they are, and the strip with the lens.
cd "$(dirname "$0")/.."; export GPU=1; date; V=$PWD/trees/dist-1150
{ DIST=$PWD/trees/dist-1150 node tools/side.mjs light rail 320,420,568,720; } > gates/1150-side.log 2>&1 &
{ DIST=$V node tools/shape.mjs 1440 light nav "main .segmented-tabs" 0 1; DIST=$V node tools/shape.mjs 390 dark /navigation/tabs "main .segmented-tabs" 0 2; } > gates/1150-shape.log 2>&1; wait
{ DIST=$V PAGES=/navigation/tabs,nav,rail node tools/gaps.mjs 1440 light; DIST=$V PAGES=/navigation/tabs,nav node tools/gaps.mjs 390 dark; DIST=$V PAGES=/navigation/tabs,nav node tools/gaps.mjs 1440 dark rtl; } > gates/1150-gaps.log 2>&1 &
{ DIST=$V node tools/look.mjs /navigation/tabs 1440 light "main .segmented-tabs" 0 2; DIST=$V node tools/look.mjs /navigation/tabs 1440 dark "main .segmented-tabs" 0 2; } > gates/1150-look.log 2>&1; wait; date
