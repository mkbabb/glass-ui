#!/bin/bash
# seq2.sh: the classic scrollbar cell, then the release spec's exit, leave and standing cells, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
log=$L/readings/c4/seq2.log
step() { echo "== $(date +%H:%M:%S) $1 $4" >> "$log"; bash "$L/critic-r4/$1" "${@:2}" >> "$log" 2>&1 || true; }
step run.sh c4-st chromium-desktop-sb 47142 st-chromium-desktop-sb2 "c4 bar"
step run.sh c4-base chromium-desktop-sb 47141 base-chromium-desktop-sb2 "c4 bar"
step exits.sh c4-st chromium-phone 47152 x-st-chromium-phone "(exit|routes|sheet|reverse|leave|standing) · "
step exits.sh c4-base chromium-phone 47151 x-base-chromium-phone "(exit|routes|sheet|reverse|leave|standing) · "
step exits.sh c4-st webkit-phone 47152 x-st-webkit-phone "standing · "
echo "== $(date +%H:%M:%S) done" >> "$log"
