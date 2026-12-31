#!/bin/bash
# Chromium, second batch: the pages open; the lens's shape; the gaps.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-b; date; 
{ node tools/pages.mjs 1440 light "behind=page"; node tools/pages.mjs 390 dark "behind=page"; } > gates/pages.log 2>&1 &
{ node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3; node tools/shape.mjs 1440 light rail ".glass-dock.vertical.expanded" 1 3; node tools/shape.mjs 390 dark nav ".dock-arms .segmented-tabs" 0 2; } > gates/shape.log 2>&1; wait
{ node tools/gaps.mjs 1440 light; node tools/gaps.mjs 390 dark; } > gates/gaps.log 2>&1 &
{ node tools/own.mjs 1440 light; node tools/own.mjs 390 dark; } > gates/own.log 2>&1; wait; date
