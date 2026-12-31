#!/bin/bash
# The first WebKit hold: the lens and the gaps, on a snapshot of the arm.
cd "$(dirname "$0")/.."; export ENGINE=webkit DIST=$PWD/trees/dist-wk; date
node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2
node tools/shape.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2
node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3
node tools/gaps.mjs 390 light
node tools/look.mjs nav 1440 light ".dock-arms .segmented-tabs" 0 2; date
