#!/usr/bin/env bash
# wk.sh: round 4's WebKit reads in one run (the lock is contended): the cure's focus, latch
# and tap cells, the 11.1.2 form's tap above the Select and its leave-finished, and
# v11.1.1's tap-out. The Select at 1440 opened by a mouse times out in WebKit on every
# tree; those cells skip. Each cell bounded at 30 s.
#   guarded --exclusive webkit --timeout 90 -- ./seat.sh ./wk.sh
set -uo pipefail
cd "$(dirname "$0")"
T=../../trees
date +%T > logs/wk-started
export SKIP=steal2-select,scroll-select,sticky-select,sbox-select,move-select
./run.sh $T/r4-cure webkit cure c3:tabopt c3:steal2 c3:sheetsteal c3:scroll c3:sticky c3:sbox \
  c3:move c3:kbd c3:stale c3:tapout c3:sheetpop r2:kbdpick \
  r2:tap:select-esc-130,select-above-130,pop-esc,mmenu-esc-130,menu-above-130 \
  r2:edge:focus,inner r2:press:130
./run.sh $T/r4-m7 webkit m7 r2:tap:select-above,select-esc-130 r2:lf:dsheet,dialog-esc,sheet-esc
./run.sh $T/c3-base webkit base c3:tapout
date +%T > logs/wk-done
