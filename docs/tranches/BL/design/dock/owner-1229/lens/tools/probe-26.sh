#!/bin/bash
# Chromium, on the last build: the glass over heavy text; the side dock's slowed frames; every page once more.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-$1; date
{ for s in light dark; do node tools/behind.mjs $s; done; } > gates/behind.log 2>&1 & ONLY=rail node tools/slow.mjs slow-rail > gates/slow-rail.log 2>&1; wait
node tools/handoff.mjs rail ".glass-dock.vertical.expanded" 1 3 > gates/handoff-5.log 2>&1 & { node tools/pages.mjs 1440 dark "behind=page"; node tools/pages.mjs 390 light "behind=page"; } > gates/pages-5.log 2>&1; wait; date
