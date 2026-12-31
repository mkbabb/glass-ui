#!/bin/bash
# Chromium, the last build of round 3: gaps and shape of the strips, a dock whose run scrolls, who owns a gesture, the pages, and the strip that pans in both trees.
cd "$(dirname "$0")/.."; export GPU=1; A=$PWD/trees/dist-$1 V=$PWD/trees/dist-$2; date
{ DIST=$A node tools/shape.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2; DIST=$V node tools/shape.mjs 1440 light /navigation/tabs "main .segmented-tabs" 0 2; } > gates/shape-6.log 2>&1 &
{ DIST=$A node tools/pan.mjs 402 714 light rail "main .glass-dock.vertical"; DIST=$A node tools/pan.mjs 1440 844 light nav "main .glass-dock"; } > gates/pan-2.log 2>&1; wait
{ DIST=$A PAGES=nav node tools/own.mjs 1440 light; DIST=$A PAGES=nav node tools/own.mjs 390 dark; } > gates/own-6.log 2>&1 &
{ DIST=$A PAGES=nav,/navigation/tabs node tools/gaps.mjs 1440 light; DIST=$A PAGES=nav,/navigation/tabs node tools/gaps.mjs 390 dark rtl; DIST=$V PAGES=/navigation/tabs node tools/gaps.mjs 390 dark; } > gates/gaps-4.log 2>&1; wait
{ DIST=$A node tools/pages.mjs 1440 light "behind=page"; DIST=$A node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-7.log 2>&1 &
{ DIST=$A node tools/scroll.mjs 1440 light rtl; DIST=$A node tools/again.mjs 390 dark 'rail~main .glass-dock~.dock-run [data-glass-dock-seat]'; DIST=$V NAME=1150 node tools/scroll.mjs 1440 light rtl; } > gates/scroll-rtl.log 2>&1; wait; date
