#!/bin/bash
cd "$(dirname "$0")/.."; export ENGINE=webkit; date; DIST=$PWD/trees/dist-1150b node tools/seam.mjs > gates/wk-seam.log 2>&1
DIST=$PWD/trees/dist-wk node tools/shape.mjs 1440 light nav "main .glass-dock" 0 3 > gates/wk-shape-3.log 2>&1
DIST=$PWD/trees/dist-wk node tools/own.mjs 1440 light > gates/wk-own.log 2>&1
DIST=$PWD/trees/dist-wk node tools/side.mjs dark nav,rail 320,420,568,720 > gates/wk-side.log 2>&1
DIST=$PWD/trees/dist-wk PAGES=/navigation/tabs,nav node tools/gaps.mjs 1440 dark rtl > gates/wk-gaps-2.log 2>&1; date
