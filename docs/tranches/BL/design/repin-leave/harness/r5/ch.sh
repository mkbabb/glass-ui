#!/usr/bin/env bash
# ch.sh: round 5's Chromium reads, one guarded run per chunk, each taking the seat
# (seat.sh), so the WebKit run waits at most one chunk for it.
cd "$(dirname "$0")"
T=../../trees
g() { ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1; echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
g $T/r5-cure chromium cure r5:relay r5:ariahid r5:glide r5:ctx r5:dlgsel r5:vbox
g $T/r5-base chromium base r5:glide r5:ctx r5:dlgsel r5:vbox
g $T/r5-r4 chromium r4 r5:glide r5:ctx r5:dlgsel r5:vbox
g $T/r5-cure chromium cure c3:sticky c3:sbox c3:scroll c3:move
g $T/r5-cure chromium cure c3:stale c3:tab c3:steal2 c3:sheetsteal c3:kbd c3:mdlgk c3:sheetpop
g $T/r5-cure chromium cure r2:kbdpick r2:kbd r2:tap
g $T/r5-cure chromium cure r2:over r2:press r2:edge r2:move r2:halo
g $T/r5-cure chromium cure r2:lf
date +%T > logs/ch-done
