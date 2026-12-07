#!/usr/bin/env bash
# MEASURE-10 H10 (RU-130, RU-181): cover10 on the tenth tree's dev server (5594, the source unplanted), in eight parts so
# each holds the seat briefly, then merged (no browser) into logs/m10-cover-tip.json and logs/m10-cover-tip.txt.
set -u; cd "$(dirname "$0")/../.."; G=~/.claude/guard/guarded; L=../logs
run() { local name="$1" mins="$2"; shift 2; echo "$(date '+%T') $name"; python3 m10/seat10.py $G --timeout "$mins" -- ./m10/at10.sh "$name.chromium" "$@"; local rc=$?; echo "$(date '+%T') $name rc=$rc"; [ $rc = 75 ] && { echo "guard REFUSED"; exit 75; }; return 0; }
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; diff -rq $W/.m10-tip/src $W/src > /dev/null || { echo "the tree's src differs from the worktree's: a plant is in; not run"; exit 3; }
./m10/serve10.sh plant start || exit 4
for k in 0 1 2 3 4 5 6 7; do
  [ -s $L/m10-cover-tip.part$k.json ] || run h10-cover-p$k 15 node m10/cover10.mjs 5594 tip --part $k/8
done
$G --light --timeout 5 -- node m10/cover10.mjs 5594 tip --merge > $L/m10-cover-tip.txt 2>&1; echo "merge rc=$?"
head -3 $L/m10-cover-tip.txt
