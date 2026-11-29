#!/usr/bin/env bash
# r-webkit.sh: round 2's WebKit reads in one run (the lock is contended): the detented Sheet's
# leave-finished on the merged tree, the cure on reka 2.10.1 and on colour's 2.11.0, and
# v11.1.1's reds for the cells new this round. Each cell bounded at 30 s.
#   guarded --exclusive webkit --timeout 60 -- ./seat.sh ./r-webkit.sh
set -uo pipefail
cd "$(dirname "$0")"
export HANG_MS=30000
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
T=../../trees
STATUS=0
./run.sh $T/merged 5811 webkit merged lf:dsheet || STATUS=$?
./run.sh $T/cure 5812 webkit cure kbd kbdpick edge:focus,inner lf:off,pop-esc,menu-esc,select-esc,tooltip,toast \
  tap:select-esc,pop-esc halo move:move-esc press:130 || STATUS=$?
REKA_DIR=$R211 ./run.sh $T/cure 5813 webkit cure211 lf:dialog-esc,sheet-esc || STATUS=$?
./run.sh $T/base 5814 webkit base kbd:-60 kbdpick edge:focus,inner lf:off || STATUS=$?
exit $STATUS
