#!/usr/bin/env bash
# wk1.sh: one WebKit run of round 5's witness cells on the critic's page: uoh and uoh2 (the
# scrim a root keeps), lost, select and freeze (the hold's ends) on rel, mbo and mb6o; flip on
# mb6o.
#   guarded --exclusive webkit --timeout 30 -- bash r5/wk1.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
bash "$R5/run.sh" webkit 7891 w-uoh uoh,uoh2 rel,mbo,mb6o
bash "$R5/run.sh" webkit 7892 w-hold lost,select,freeze rel,mbo,mb6o
bash "$R5/run.sh" webkit 7893 w-flip flip mb6o
