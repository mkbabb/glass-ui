#!/usr/bin/env bash
# r2.sh — in one guarded WebKit hold: the joint trees built (v11.1.1 with the phone-scroll
# and atlas-rows cures, without and with this patch), then v11.1.1's WebKit cells that the
# cure turns (the Select's and the popover's taps, the press, the move, the halo, the
# detented sheet's leave-finished), then the tap-above cells on the joint trees, where WebKit
# needs phone-scroll's layer for a tap above a list to close it.
set -uo pipefail
cd "$(dirname "$0")"
STATUS=0
for tree in jointbase joint; do
  ./build-tree.sh ../trees/$tree > logs/build-$tree.log 2>&1 || { echo "$tree build failed"; STATUS=1; }
done
./rerun.sh ../trees/base 5585 webkit base tap select-,pop- logs/base-webkit-tap.jsonl || STATUS=$?
./multi.sh ../trees/base 5585 webkit base press move halo || STATUS=$?
./rerun.sh ../trees/base 5585 webkit base lf dsheet logs/base-webkit-lf.jsonl || STATUS=$?
for tree in jointbase joint; do
  ./rerun.sh ../trees/$tree 5586 webkit $tree tap select-above,menu-above logs/$tree-webkit-tap.jsonl || STATUS=$?
done
# A tap beside a Dialog, a Sheet, a list or a menu closes it in WebKit only with
# phone-scroll's answer to the tap's click, so the leave-finished cells closed by a tap
# read on the joint tree.
./rerun.sh ../trees/joint 5586 webkit joint lf -tap logs/joint-webkit-lf.jsonl || STATUS=$?
exit $STATUS
