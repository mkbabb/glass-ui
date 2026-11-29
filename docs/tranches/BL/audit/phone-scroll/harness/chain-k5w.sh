#!/usr/bin/env bash
# chain-k5w.sh: the round-5 critic's WebKit chain, one browser at a time, under
# `guarded --exclusive webkit`. On k5-plain and k5-cure: critic-r5's rail, halo, reverse,
# grab, reaim and turn lanes; exits.mjs (the inset cells and three detented ones);
# witness-r7.mjs frames and rtl. Then on 11.1.1 against 11.1.2 with the cure: exits.mjs's
# same cells and witness-r7 frames.
cd "$(dirname "$0")"
CELLS=inset-desk,inset-desk-touch,inset-land,inset-land-mouse,right-det-free,det-tall,pdrawer-bar
for lane in rail held halo reverse grab reaim turn; do ./batch-k5.sh webkit critic-r5.mjs "$lane"; done
./batch-k5.sh webkit exits.mjs "$CELLS"
./batch-k5.sh webkit witness-r7.mjs frames
./batch-k5.sh webkit witness-r7.mjs rtl
export K5_TREES="c1112:k5-1112:5583"
./batch-k5.sh webkit exits.mjs "$CELLS"
./batch-k5.sh webkit witness-r7.mjs frames
./batch-k5.sh webkit critic-r5.mjs rail
