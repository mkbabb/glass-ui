#!/usr/bin/env bash
# wk-batch.sh: one WebKit run of the critic's select and uoh cells (rel, mbo, and the trial
# cure4 for uoh), then the exits gate's sheet cells in webkit-phone on mbo.
#   guarded --exclusive webkit --timeout 40 -- bash critic4/wk-batch.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/lib.sh"
bash "$C4/run.sh" webkit 7876 w-sel select rel,mbo
bash "$C4/run.sh" webkit 7877 w-uoh-cure4 uoh cure4
bash "$C4/gate.sh" webkit-phone w1 mbo
