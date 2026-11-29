#!/usr/bin/env bash
# r-chrome3.sh: the cure's leave-finished on colour's reka 2.11.0 (Dialog and Sheets, as colour
# mounts them, and with motion off), and the cells the stopped lf run left unread.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
T=../../trees/cure
STATUS=0
REKA_DIR=$R211 ./run.sh $T 5805 chromium cure211 lf:dialog-esc,sheet-esc,lazydialog-tap,lazysheet-tap || STATUS=$?
SCHEMES=dark MOTIONS=reduce ./run.sh $T 5804 chromium cure-dre lf:lazy,rsheet,off,tooltip,toast || STATUS=$?
./run.sh $T 5804 chromium cure-again lf:offsheet-esc,tooltip-leave || STATUS=$?
exit $STATUS
