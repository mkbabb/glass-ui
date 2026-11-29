#!/usr/bin/env bash
# r-chrome.sh <base|cure>: round 2's Chromium reads on one tree. v11.1.1 (base) reads only the
# cells new this round; the cure reads every witness. Under the guard, one tree per run.
set -uo pipefail
cd "$(dirname "$0")"
R211=/Users/mkbabb/Programming/value.js/.worktrees/c62g/node_modules/reka-ui
T=../../trees/$1
STATUS=0
if [ "$1" = base ]; then
  ./run.sh $T 5801 chromium base kbd edge:focus,inner lf:off || STATUS=$?
  REKA_DIR=$R211 ./run.sh $T 5802 chromium base211 lf:off || STATUS=$?
else
  ./run.sh $T 5803 chromium cure kbd edge:focus,inner,clickthru-pop,scroll,reopen,move-select tap press move over:130 halo || STATUS=$?
fi
exit $STATUS
