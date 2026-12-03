#!/usr/bin/env bash
# ch.sh <chunk>: one Chromium chunk of round 6's reads, guarded, taking the seat.
#   1  sub (probe6s.mjs: the menu's and the ContextMenu's Export sub-menu) on both trees
#   2  the one-frame relay (the round-5 critic's probe5r.mjs, SCROLL_N=3) on both trees,
#      and the two-frame relay (SCROLL_N=4) on the cure
#   3  the cure: ariahid, ctx, glide, vbox, dlgsel, sticky, sbox, scroll, move
#   4  the cure: stale, tab, steal2, sheetsteal, kbd and kbdpick (round 2's)
#   5  the cure: round 2's tap, over, press, halo and lf, and c5's dlghide
#   6  the relay with the re-lay and the scroll in the same frame (SCROLL_N=2) on the cure,
#      the window this round leaves
set -e
cd "$(dirname "$0")"
T=../../trees
g() { ~/.claude/guard/guarded --timeout 40 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1 || echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
case "$1" in
  1) g $T/r6-base chromium v1111 s6:sub
     g $T/r6-cure chromium cure s6:sub ;;
  2) SCROLL_N=3 g $T/r6-cure chromium cure-sn3 r5r:relay
     SCROLL_N=3 g $T/r6-base chromium v1111-sn3 r5r:relay
     g $T/r6-cure chromium cure r5:relay ;;
  3) g $T/r6-cure chromium cure r5:ariahid r5:ctx r5:glide r5:vbox r5:dlgsel c3:sticky c3:sbox c3:scroll c3:move ;;
  4) g $T/r6-cure chromium cure c3:stale c3:tab c3:steal2 c3:sheetsteal r2:kbd r2:kbdpick ;;
  5) g $T/r6-cure chromium cure r2:tap r2:over r2:press r2:halo r2:lf c5:dlghide ;;
  6) SCROLL_N=2 g $T/r6-cure chromium cure-sn2 r5r:relay ;;
esac
