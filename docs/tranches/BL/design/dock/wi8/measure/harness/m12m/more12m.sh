#!/usr/bin/env bash
# more12m.sh <leg|g10> <engine>: MEASURE-12 part M, the resume: more takes of two readings one take left open, on the one
# build. leg: hard cell 5's `click()` retarget, five more takes of p3-seat-long-coarse (RU-286). g10: RU-278 M8's ink
# in the overlap, three more runs of inv12's cell (one frame in WebKit read 1.0221 against 1.02). Run inside one guard.
set -u; H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L=../logs; E="$2"
case "$1" in
  leg) for k in 1 2 3 4 5; do node m12/probe12.mjs $W dock-wi8 scenarios-m12/p3-seat-long-coarse.json --port 5591 --engine $E --out ../rows/m12m-leg/take$k --no-strip >> $L/m12m-leg.$E.log 2>&1; done
       python3 s12/leg12.py $(ls ../rows/m12m-leg/take*/p3-seat-long-coarse.wi8.$E.*.rows.json*) > $L/m12m-leg.$E.txt 2>&1;;
  g10) for k in 1 2 3; do node m12/inv12.mjs $E tip=$W/.m10-tip/wdist-tip $L/m12m-g10-$k.$E.json --only g10; done > $L/m12m-g10.$E.txt 2>&1;;
esac
