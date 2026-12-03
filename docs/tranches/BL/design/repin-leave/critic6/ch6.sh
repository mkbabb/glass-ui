#!/usr/bin/env bash
# ch6.sh <chunk>: one Chromium chunk of the round-6 critic's reads, guarded, taking the seat.
#   1  v11.1.1 and the cure: sub (menu and ContextMenu); the cure: the relay with the scroll
#      in the re-lay's frame (SCROLL_N=2) and one frame after it (SCROLL_N=3)
#   2  11.1.3 and 11.1.3 with the merged form: round 2's tap at 390, sub, ariahid, the
#      one-frame relay, round 2's lf
#   3  11.1.3 with the merged form: the rest (ctx, glide, vbox, sticky, sbox, scroll, move,
#      stale, tab, steal2, sheetsteal, kbd, kbdpick, over, press, halo, dlghide)
set -e
cd "$(dirname "$0")"
T=$(cd ../trees && pwd)
g() { ~/.claude/guard/guarded --timeout 40 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1 || echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
case "$1" in
  1) g $T/k6-cure chromium cure s6:sub
     g $T/k6-base chromium v1111 s6:sub
     SCROLL_N=2 g $T/k6-cure chromium cure-sn2 r5r:relay
     SCROLL_N=3 g $T/k6-cure chromium cure-sn3 r5r:relay ;;
  2) g $T/k6-r113 chromium r113 r2:tap s6:sub
     g $T/k6-r113c chromium r113c r2:tap s6:sub r5:ariahid r2:lf
     SCROLL_N=3 g $T/k6-r113c chromium r113c-sn3 r5r:relay ;;
  3) g $T/k6-r113c chromium r113c r5:ctx r5:glide r5:vbox c3:sticky c3:sbox c3:scroll c3:move
     g $T/k6-r113c chromium r113c c3:stale c3:tab c3:steal2 c3:sheetsteal r2:kbd r2:kbdpick r2:over r2:press r2:halo c5:dlghide ;;
esac
