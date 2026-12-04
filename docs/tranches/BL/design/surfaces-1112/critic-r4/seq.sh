#!/bin/bash
# seq.sh: the round 4 critic's browser queue, one run at a time, WebKit early.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
R=$L/critic-r4/run.sh
log=$L/readings/c4/seq.log
step() { echo "== $(date +%H:%M:%S) $4" >> "$log"; bash "$R" "$@" >> "$log" 2>&1 || true; }
step c4-st webkit-phone 47142 st-webkit-phone
step c4-base webkit-phone 47141 base-webkit-phone
step c4-st chromium-phone 47142 st-chromium-phone
step c4-base chromium-phone 47141 base-chromium-phone
step c4-85 webkit-phone 47143 r85-webkit-phone "c4 layer|r5 |c3 wc|r3 |r2 live"
step c4-85 chromium-phone 47143 r85-chromium-phone "c4 layer|r5 |c3 wc|r3 |r2 live"
step c4-st webkit-desktop 47142 st-webkit-desktop
step c4-st chromium-desktop 47142 st-chromium-desktop
step c4-st chromium-desktop-sb 47142 st-chromium-desktop-sb
step c4-base webkit-desktop 47141 base-webkit-desktop
step c4-base chromium-desktop 47141 base-chromium-desktop
step c4-alt webkit-phone 47144 alt-webkit-phone "c4 layer|r5 |c3 wc|r3 |r2 live"
echo "== $(date +%H:%M:%S) done" >> "$log"
