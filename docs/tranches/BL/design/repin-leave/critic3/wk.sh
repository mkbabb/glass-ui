#!/usr/bin/env bash
# wk.sh: the round-3 critic's WebKit cells on both trees, then the detented Sheet and the
# Dialog on the 11.1.2 form (trees/c3-m7), in one guarded --exclusive webkit run. It takes
# the seat first (seat.sh), so it waits at most one Chromium chunk. The Select at 1440 opened
# by a mouse times out in WebKit on every tree; those cells skip.
cd "$(dirname "$0")"
exec ./seat.sh bash -c '
date +%T > logs/wk-started
export SKIP=steal2-select,scroll-select,sticky-select,sbox-select,move-select
./run.sh webkit tabopt steal2 sheetsteal scroll sticky sbox move kbd sheetpop stale
./m7.sh webkit "lf-dsheet-esc,lf-dsheet-tap,lf-lazydsheet-esc,lf-dialog-esc,lf-sheet-esc"
date +%T > logs/wk-done'
