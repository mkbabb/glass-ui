#!/bin/bash
# Chromium, the final build: the stage, a run that scrolls, who owns a gesture on the rail, every end, the pages, the gaps.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-$1; date
{ node tools/stage.mjs light; node tools/pan.mjs 402 714 light rail "main .glass-dock.vertical"; node tools/pan.mjs 1440 500 dark nav ".glass-dock.vertical.expanded"; node tools/pan.mjs 1440 844 light nav "main .glass-dock"; } > gates/stage.log 2>&1 &
{ PAGES=rail node tools/own.mjs 1440 light; PAGES=nav,rail node tools/own.mjs 390 dark; } > gates/own-5.log 2>&1; wait; grep "past the bar at most" gates/stage.log > gates/pan.log
{ node tools/pages.mjs 1440 light "behind=page"; node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-6.log 2>&1 & { node tools/ends.mjs light; PAGES=nav,rail,capsule node tools/gaps.mjs 1440 light; } > gates/ends-2.log 2>&1; wait; date
