#!/usr/bin/env bash
# ch.sh (the round-5 critic, Dec 1) <chunk>: one Chromium chunk, guarded, taking the seat.
set -e
cd "$(dirname "$0")"
T=../trees
g() { ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./run.sh "$@" >> logs/ch-run-d1.log 2>&1 || true; echo "$(date +%T) $3 exit done" >> logs/ch-run-d1.log; }
case "$1" in
  1) g $T/c5-base chromium v1111 c5:dlghide s5:sub r5:relay r5:ariahid
     g $T/c5-cure chromium cure c5:dlghide s5:sub r5:relay r5:ariahid ;;
  2) g $T/c5-cure chromium cure r5:glide r5:ctx r5:vbox r5:dlgsel c3:sticky c3:sbox c3:scroll c3:move ;;
  3) g $T/c5-cure chromium cure c3:stale c3:tab c3:steal2 c3:sheetsteal r2:kbd r2:kbdpick ;;
  4) export SCROLL_N=3
     g $T/c5-cure chromium cure-sn3 r5r:relay
     g $T/c5-base chromium v1111-sn3 r5r:relay ;;
esac
