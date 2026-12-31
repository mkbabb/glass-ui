#!/bin/bash
# The pages of the build open: 1440 and 390, light and dark; then the seam, on the build and on 11.5.0's.
cd "$(dirname "$0")/.."; export GPU=1; W=$PWD/trees/dist-$1 V=$PWD/trees/dist-1150c; date
{ DIST=$W node tools/pages.mjs 1440 light "behind=page"; DIST=$W node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-4.log 2>&1 &
{ DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" light; DIST=$W node tools/seam.mjs nav ".dock-arms .segmented-tabs" dark; DIST=$V node tools/seam.mjs /navigation/tabs "main .segmented-tabs" light; DIST=$V node tools/seam.mjs /navigation/tabs "main .segmented-tabs" dark; } > gates/seam.log 2>&1; wait; date
