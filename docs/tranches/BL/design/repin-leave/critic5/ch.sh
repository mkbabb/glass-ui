#!/usr/bin/env bash
# ch.sh (the round-5 critic) <chunk>: one Chromium chunk, guarded, taking the seat.
cd "$(dirname "$0")"
T=../trees
g() { ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1; echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
case "$1" in
  1) g $T/c5-base chromium base c5:dlghide r5:relay r5:ariahid
     g $T/c5-cure chromium cure c5:dlghide r5:relay r5:ariahid ;;
  2) g $T/c5-cure chromium cure r5:glide r5:ctx r5:vbox r5:dlgsel c3:sticky c3:sbox c3:scroll c3:move ;;
  3) g $T/c5-cure chromium cure c3:stale c3:tab c3:steal2 r2:kbd r2:kbdpick ;;
esac
