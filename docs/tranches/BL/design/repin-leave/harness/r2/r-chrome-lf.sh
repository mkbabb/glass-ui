#!/usr/bin/env bash
# r-chrome-lf.sh: the cure's leave-finished on every surface, on reka 2.10.1 and on colour's 2.11.0.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
T=../../trees/cure
STATUS=0
./run.sh $T 5804 chromium cure lf || STATUS=$?
REKA_DIR=$R211 ./run.sh $T 5805 chromium cure211 lf:dialog,sheet || STATUS=$?
exit $STATUS
