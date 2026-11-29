#!/usr/bin/env bash
# chain-k5c.sh: the round-5 critic's Chromium chain, one browser at a time. Builds the
# 11.1.2 tree (release/11.1.2 at 5269259a0 with cure.patch), then on k5-plain and k5-cure:
# critic-r5 turn; exits.mjs (the inset cells and three detented ones); witness-r7.mjs
# frames, stall (both on the GPU lane) and rtl; then on 11.1.1 against 11.1.2 with the
# cure: exits.mjs's same cells, witness-r7 frames on the GPU lane, and critic-r5 halo.
cd "$(dirname "$0")"
CELLS=inset-desk,inset-desk-touch,inset-land,inset-land-mouse,right-det-free,det-tall,pdrawer-bar
./build-k5.sh ../trees/k5-1112 > logs/k5/build-1112.log 2>&1; echo "build 1112 rc=$?"
./batch-k5.sh chromium critic-r5.mjs turn
./batch-k5.sh chromium exits.mjs "$CELLS"
./batch-k5.sh chromium witness-r7.mjs frames gpu
./batch-k5.sh chromium witness-r7.mjs stall gpu
./batch-k5.sh chromium witness-r7.mjs rtl
export K5_TREES="c1112:k5-1112:5583"
./batch-k5.sh chromium exits.mjs "$CELLS"
./batch-k5.sh chromium witness-r7.mjs frames gpu
./batch-k5.sh chromium critic-r5.mjs halo
./batch-k5.sh chromium critic-r5.mjs turn
