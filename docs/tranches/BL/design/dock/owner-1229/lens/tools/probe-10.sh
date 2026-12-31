#!/bin/bash
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-d; date
node tools/trace.mjs 1440 light nav ".dock-arms .segmented-tabs" 0 2 > gates/trace.log 2>&1; node tools/trace.mjs 1440 light nav "main .glass-dock" 0 3 >> gates/trace.log 2>&1; date
