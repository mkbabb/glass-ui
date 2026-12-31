#!/bin/bash
# Chromium: side docks at 1 to 13 seats, each on a page of its own and held open.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-c; date
node tools/side-n.mjs light 320,420,568 1,2,6,9,13 > gates/side-n.log 2>&1 &
node tools/side-n.mjs dark 720,900 1,2,6,9,13 > gates/side-n-dark.log 2>&1; wait
node tools/side-n.mjs dark 420,720 2,9,13 200 > gates/side-n-200.log 2>&1; date
