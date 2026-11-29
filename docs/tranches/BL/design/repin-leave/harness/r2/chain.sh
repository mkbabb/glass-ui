#!/usr/bin/env bash
# chain.sh: the rest of round 2's heavy runs, one at a time, each its own guarded run.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
T=../../trees
./seat.sh $G --timeout 40 -- ./r-chrome3.sh > logs/chrome3.out 2>&1; echo "chrome3 exit $?"
./seat.sh $G --timeout 20 -- ./units.sh $T/cure $T/merged > logs/units.out 2>&1; echo "units exit $?"
./seat.sh $G --timeout 40 -- ./daraksha/run.sh > logs/budget.out 2>&1; echo "budget exit $?"
