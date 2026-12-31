#!/bin/bash
# Chromium, on the last build: the stage's side dock, every end again, the pages.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-$1; date; [ -f gates/stage-before.log ] || sed -n '/before/,/after/p' gates/stage.log > gates/stage-before.log
{ node tools/stage.mjs light; node tools/stage.mjs dark; } > gates/stage.log 2>&1 &
{ node tools/ends.mjs light; } > gates/ends-2.log 2>&1; wait
{ node tools/pages.mjs 1440 light "behind=page"; node tools/pages.mjs 390 dark "behind=page"; } > gates/pages-6.log 2>&1 & { node tools/handoff.mjs rail ".glass-dock.vertical.expanded" 1 3; PAGES=nav,rail node tools/gaps.mjs 390 light; } > gates/last.log 2>&1; wait; date
