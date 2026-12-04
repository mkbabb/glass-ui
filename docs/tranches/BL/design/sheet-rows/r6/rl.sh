#!/usr/bin/env bash
# rl.sh <engine>: the detented sheet's leave cells (repin-leave's lf, wait, kwait, reopen and
# early) on MB-08 over the head as it stands (mb8), then on the head (rel4), in <engine>. The
# leave pages are built first where trees/sr6-rl has none (r6/build-rl.sh). One browser run.
#   guarded --timeout 45 -- bash r6/rl.sh chromium
#   guarded --exclusive webkit --timeout 45 -- bash r6/rl.sh webkit
set -uo pipefail
R6="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6"
RLD="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/sr6-rl"
need=""
for l in rel4 mb8; do [ -f "$RLD/$l/index.html" ] || need="${need:+$need,}$l"; done
if [ -n "$need" ]; then bash "$R6/build-rl.sh" "$need" || exit 5; fi
bash "$R6/run-rl.sh" mb8 "$1" lf,wait,kwait,x
bash "$R6/run-rl.sh" rel4 "$1" lf,wait,kwait,x
