#!/bin/bash
# Chromium, the last build: the dock's lens now beside its run: a run that scrolls, the shape, the hand-back, the owners, the pictures, the pages.
cd "$(dirname "$0")/.."; W=$PWD/trees/dist-$1; export GPU=1 DIST=$W; date
{ node tools/pan.mjs 402 714 light rail "main .glass-dock.vertical"; node tools/pan.mjs 1440 500 dark nav ".glass-dock.vertical.expanded"; node tools/pan.mjs 1440 844 light nav "main .glass-dock"; } > gates/pan.log 2>&1 &
{ node tools/shape.mjs 1440 dark nav "main .glass-dock" 0 3; node tools/shape.mjs 1440 light rail ".glass-dock.vertical.expanded" 1 3; DIST=$PWD/trees/v1150/demo-dist node tools/shape.mjs 1440 light /navigation/tabs "main .segmented-tabs" 0 2; } > gates/shape-5.log 2>&1; wait
{ node tools/handoff.mjs rail ".glass-dock.vertical.expanded" 1 3; node tools/handoff.mjs nav "main .glass-dock" 0 2 dark; PAGES=nav,rail node tools/own.mjs 1440 light; } > gates/own-4.log 2>&1 &
{ node tools/pages.mjs 1440 light "behind=page"; node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-6.log 2>&1; wait
ONLY=dock node tools/slow.mjs slow-dock > gates/slow-dock.log 2>&1; date
