#!/usr/bin/env bash
# r1.sh — the cure's WebKit leave-finished and halo cells, and its popover tap cells again (a hung
# run took the dark, reduced-motion ones down). One server, one guarded WebKit hold.
set -uo pipefail
cd "$(dirname "$0")"
STATUS=0
./multi.sh ../trees/cure 5585 webkit cure lf halo || STATUS=$?
./rerun.sh ../trees/cure 5585 webkit cure tap pop- || STATUS=$?
python3 merge.py logs/cure-webkit-tap.jsonl logs/cure-webkit-tap.rerun.jsonl
exit $STATUS
