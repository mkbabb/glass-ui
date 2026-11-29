#!/usr/bin/env bash
# r-chrome2.sh: Chromium on the final builds: the keyboard picks on both trees, the Select's
# cells again on the cure, and the detented Sheet's leave-finished on the merged tree.
set -uo pipefail
cd "$(dirname "$0")"
T=../../trees
STATUS=0
./run.sh $T/cure 5806 chromium cure kbdpick kbd:select tap:select-esc || STATUS=$?
./run.sh $T/base 5807 chromium base kbdpick || STATUS=$?
./run.sh $T/merged 5808 chromium merged lf:dsheet || STATUS=$?
exit $STATUS
