#!/usr/bin/env bash
# ch.sh: round 4's Chromium reads, one guarded run per chunk, each taking the seat
# (seat.sh), so the WebKit run waits at most one chunk for it.
cd "$(dirname "$0")"
T=../../trees
g() { ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1; echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
g $T/r4-cure chromium cure c3:sticky c3:sbox c3:scroll c3:move
g $T/r4-cure chromium cure c3:stale c3:tab c3:steal2 c3:sheetsteal c3:kbd c3:tapout c3:sheetpop c3:mdlgk
g $T/r4-cure chromium cure r2:kbdpick r2:kbd r2:tap r2:over r2:press
g $T/r4-cure chromium cure r2:edge r2:halo r2:move
g $T/r4-cure chromium cure r2:lf
g $T/r4-m7 chromium m7 r2:lf:dsheet,dialog-esc,sheet-esc r2:tap:select-above c3:tapout c3:sticky c3:stale
g $T/c3-base chromium base c3:tapout
date +%T > logs/ch-done
