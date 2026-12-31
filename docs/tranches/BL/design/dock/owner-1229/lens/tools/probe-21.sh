#!/bin/bash
# The second round's first batch, Chromium: slowed frames, the ends, the shading of whole pages.
cd "$(dirname "$0")/.."; export GPU=1 DIST=$PWD/trees/dist-$1; date
{ node tools/slow.mjs slow; } > gates/slow.log 2>&1 &
node tools/ends.mjs light > gates/ends.log 2>&1; wait; { node tools/shade.mjs light; node tools/shade.mjs dark; } > gates/shade.log 2>&1; date
